export const account = 'elbaznoreddine'
const endpoint = 'https://api.github.com/users/' + account + '/repos'
const pageSize = 100

export interface Repository {
  id: number
  name: string
  description: string | null
  language: string | null
  topics: string[]
  stargazers_count: number
  forks_count: number
  updated_at: string
  html_url: string
  homepage: string | null
  has_pages: boolean
  private: boolean
  fork: boolean
}

export interface RepositorySnapshot {
  items: Repository[]
  checkedAt: number
}

export class GitHubRateLimit extends Error {
  readonly retryAt: number

  constructor(retryAt: number) {
    super('GitHub’s API rate limit has been reached.')
    this.retryAt = retryAt
  }
}

export async function fetchRepositories(
  signal: AbortSignal,
  request: typeof fetch = fetch,
): Promise<RepositorySnapshot> {
  const repositories = new Map<number, Repository>()
  let page = 1
  let hasNext = true

  while (hasNext) {
    const url = new URL(endpoint)
    url.search = new URLSearchParams({
      type: 'owner',
      sort: 'created',
      direction: 'asc',
      per_page: String(pageSize),
      page: String(page),
    }).toString()

    const response = await request(url, {
      signal,
      cache: 'no-cache',
      headers: { Accept: 'application/vnd.github+json' },
    })

    if (!response.ok) {
      const quotaExceeded = response.headers.get('x-ratelimit-remaining') === '0'
      const retryAfter = response.headers.get('retry-after')
      const rateLimited = response.status === 429 ||
        (response.status === 403 && (quotaExceeded || retryAfter !== null ||
          /rate limit/i.test(await response.text())))

      if (rateLimited) {
        const now = Date.now()
        const reset = Number(response.headers.get('x-ratelimit-reset')) * 1000
        const retryDelay = retryAfter === null ? 0 : Number(retryAfter) * 1000
        const retryDate = retryAfter === null ? 0 : Date.parse(retryAfter)
        throw new GitHubRateLimit(Math.max(now + 60_000, reset || 0,
          now + (retryDelay || 0), retryDate || 0))
      }
      throw new Error('GitHub returned HTTP ' + response.status + '.')
    }

    const items: Repository[] = await response.json()
    if (!Array.isArray(items)) throw new Error('GitHub returned an unexpected response.')

    for (const item of items) {
      if (!item.private) repositories.set(item.id, item)
    }

    const links = response.headers.get('link')
    hasNext = links ? /;\s*rel="next"/i.test(links) : items.length === pageSize
    page += 1
  }

  return { items: [...repositories.values()], checkedAt: Date.now() }
}

export type SortOrder = 'updated' | 'stars' | 'forks' | 'name'

export function selectRepositories(items: Repository[], search: string, language: string, sort: SortOrder) {
  const query = search.trim().toLowerCase()
  return items.filter(repo => {
    const repoLanguage = repo.language ?? 'Unspecified'
    const searchable = [repo.name, repo.description, repoLanguage, ...repo.topics].join(' ').toLowerCase()
    return (!language || repoLanguage === language) && (!query || searchable.includes(query))
  }).sort((a, b) => {
    const byName = a.name.localeCompare(b.name)
    if (sort === 'stars') return b.stargazers_count - a.stargazers_count || byName
    if (sort === 'forks') return b.forks_count - a.forks_count || byName
    if (sort === 'name') return byName
    return b.updated_at.localeCompare(a.updated_at) || byName
  })
}

export function demoUrl(repo: Repository) {
  const homepage = repo.homepage?.trim()
  if (homepage) {
    try {
      const url = new URL(/^[a-z][a-z\d+.-]*:/i.test(homepage) ? homepage : 'https://' + homepage)
      if ((url.protocol === 'https:' || url.protocol === 'http:') &&
          !url.username && !url.password && url.href.replace(/\/$/, '') !== repo.html_url.replace(/\/$/, '')) {
        return url.href
      }
    } catch {
      // GitHub permits free-form values in this field.
    }
  }

  if (!repo.has_pages) return undefined
  const base = 'https://' + account + '.github.io/'
  return repo.name.toLowerCase() === account + '.github.io'
    ? base
    : base + encodeURIComponent(repo.name) + '/'
}
