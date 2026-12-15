import assert from 'node:assert/strict'
import test from 'node:test'
import { demoUrl, fetchRepositories, GitHubRateLimit, selectRepositories } from './github.ts'

const repo = (id, details = {}) => ({
  id, name: 'repo-' + id, description: null, language: 'C',
  topics: [], stargazers_count: 0, forks_count: 0, updated_at: '2026-01-01T00:00:00Z',
  html_url: 'https://github.com/elbaznoreddine/repo-' + id,
  homepage: null, has_pages: false, private: false, fork: false, ...details,
})

test('collects every page and excludes private results and duplicate IDs', async () => {
  const calls = []
  const request = async url => {
    const page = Number(url.searchParams.get('page'))
    calls.push(page)
    assert.equal(url.searchParams.get('per_page'), '100')
    if (page === 1) return Response.json([repo(1), repo(2)], {
      headers: { link: '<https://api.github.com/?page=2>; rel="next"' },
    })
    return Response.json([repo(2, { stargazers_count: 9 }), repo(3, { private: true }), repo(4)])
  }
  const snapshot = await fetchRepositories(new AbortController().signal, request)
  assert.deepEqual(calls, [1, 2])
  assert.deepEqual(snapshot.items.map(item => item.id), [1, 2, 4])
  assert.equal(snapshot.items[1].stargazers_count, 9)
})

test('continues after a full page when Link is unavailable', async () => {
  const request = async url => Response.json(url.searchParams.get('page') === '1'
    ? Array.from({ length: 100 }, (_, index) => repo(index))
    : [repo(100)])
  const snapshot = await fetchRepositories(new AbortController().signal, request)
  assert.equal(snapshot.items.length, 101)
})

test('a second refresh replaces the snapshot including deleted repositories', async () => {
  let ids = [1, 2]
  const request = async () => Response.json(ids.map(id => repo(id)))
  const before = await fetchRepositories(new AbortController().signal, request)
  ids = [2, 3]
  const after = await fetchRepositories(new AbortController().signal, request)
  assert.deepEqual(before.items.map(item => item.id), [1, 2])
  assert.deepEqual(after.items.map(item => item.id), [2, 3])
})

test('a failure on a subsequent page rejects the entire snapshot', async () => {
  const request = async url => url.searchParams.get('page') === '1'
    ? Response.json([repo(1)], { headers: { link: '<https://api.github.com/?page=2>; rel="next"' } })
    : new Response('Unavailable', { status: 503 })
  await assert.rejects(fetchRepositories(new AbortController().signal, request), /503/)
})

test('backs off when GitHub returns 429 or a quota-exceeded 403', async () => {
  for (const status of [403, 429]) {
    const request = async () => new Response('Rate limit exceeded', {
      status, headers: { 'x-ratelimit-remaining': '0', 'retry-after': '120' },
    })
    const minimum = Date.now() + 120_000
    await assert.rejects(fetchRepositories(new AbortController().signal, request), error =>
      error instanceof GitHubRateLimit && error.retryAt >= minimum)
  }
})

test('searches topics, filters language, and sorts by rating or updates', () => {
  const items = [repo(1, { topics: ['linux'], stargazers_count: 2 }),
    repo(2, { name: 'linux-tools', stargazers_count: 5, updated_at: '2026-02-01T00:00:00Z' }),
    repo(3, { language: 'Java', description: 'Linux backend' })]
  assert.deepEqual(selectRepositories(items, ' linux ', 'C', 'stars').map(item => item.id), [2, 1])
  assert.deepEqual(selectRepositories(items, '', '', 'updated').map(item => item.id), [2, 1, 3])
})

test('uses safe homepage links or the default GitHub Pages route', () => {
  assert.equal(demoUrl(repo(1, { homepage: 'demo.example.org' })), 'https://demo.example.org/')
  assert.equal(demoUrl(repo(1, { homepage: 'javascript:alert(1)' })), undefined)
  assert.equal(demoUrl(repo(1, { homepage: 'https://user:secret@example.org' })), undefined)
  assert.equal(demoUrl(repo(1, { has_pages: true })), 'https://elbaznoreddine.github.io/repo-1/')
  assert.equal(demoUrl(repo(1, { name: 'elbaznoreddine.github.io', has_pages: true })), 'https://elbaznoreddine.github.io/')
})

