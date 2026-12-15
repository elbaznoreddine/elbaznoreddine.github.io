import { useCallback, useEffect, useRef, useState } from 'react'
import { fetchRepositories, GitHubRateLimit } from './github'
import type { RepositorySnapshot } from './github'

const cacheKey = 'elbaznoreddine:public-repositories:v1'
const maxCacheAge = 24 * 60 * 60 * 1000
const refreshInterval = 60_000

function loadSnapshot(): RepositorySnapshot | null {
  try {
    const saved = localStorage.getItem(cacheKey)
    if (!saved) return null
    const data = JSON.parse(saved) as RepositorySnapshot
    if (Array.isArray(data.items) && Date.now() - data.checkedAt < maxCacheAge) return data
  } catch {
    // Private browsing or disabled storage can prevent access.
  }
  return null
}

export function useRepositories() {
  const [snapshot, setSnapshot] = useState(loadSnapshot)
  const [busy, setBusy] = useState(true)
  const [error, setError] = useState<string>()
  const [retryAt, setRetryAt] = useState(0)
  const controller = useRef<AbortController | null>(null)
  const pausedUntil = useRef(0)

  const refresh = useCallback(async () => {
    if (document.hidden || controller.current || Date.now() < pausedUntil.current) return

    const request = new AbortController()
    controller.current = request
    const deadline = window.setTimeout(() => request.abort('timeout'), 20_000)
    setBusy(true)
    setError(undefined)
    setRetryAt(0)

    try {
      const result = await fetchRepositories(request.signal)
      if (request.signal.aborted) return
      setSnapshot(result)
      try {
        localStorage.setItem(cacheKey, JSON.stringify(result))
      } catch {
        // The in-memory snapshot remains usable without storage.
      }
    } catch (cause) {
      if (request.signal.aborted && request.signal.reason !== 'timeout') return
      if (cause instanceof GitHubRateLimit) {
        pausedUntil.current = cause.retryAt
        setRetryAt(cause.retryAt)
        setError('GitHub’s rate limit has been reached. Updates will resume automatically.')
      } else {
        setError('GitHub repositories could not be refreshed. Check your connection or retry.')
      }
    } finally {
      window.clearTimeout(deadline)
      if (controller.current === request) {
        controller.current = null
        setBusy(false)
      }
    }
  }, [])

  useEffect(() => {
    void refresh()
    const onVisibility = () => {
      if (!document.hidden) void refresh()
    }
    const timer = window.setInterval(refresh, refreshInterval)
    document.addEventListener('visibilitychange', onVisibility)
    window.addEventListener('online', onVisibility)

    return () => {
      window.clearInterval(timer)
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('online', onVisibility)
      const active = controller.current
      controller.current = null
      active?.abort()
    }
  }, [refresh])

  return { snapshot, busy, error, retryAt, refresh }
}
