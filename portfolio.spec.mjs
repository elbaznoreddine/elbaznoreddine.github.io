import { expect, test } from '@playwright/test'

const site = process.env.PORTFOLIO_URL ?? 'http://localhost:4173/'
const api = 'https://api.github.com/users/elbaznoreddine/repos?**'

test('public site renders, downloads the CV, and fits a phone viewport', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('console', message => {
    if (message.type() === 'error') errors.push(message.text())
  })

  await page.goto(site)
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Noreddine')
  const portrait = page.getByRole('img', { name: 'Portrait of Noreddine EL BAZ' })
  await expect(portrait).toBeVisible()
  await expect.poll(() => portrait.evaluate(image => image.naturalWidth)).toBeGreaterThan(0)
  await expect(page.getByRole('heading', { name: 'Findoo', exact: true }).first()).toBeVisible()
  await expect(page.getByRole('link', { name: 'Visit Findoo website' })).toHaveAttribute('href', 'https://findoo.tech')
  await expect(page.locator('figcaption')).toHaveText('How Findoo delivers a message')
  await expect(page.getByRole('button', { name: 'Open navigation' })).toBeVisible()
  await page.getByRole('button', { name: 'Open navigation' }).click()
  const navigation = page.getByRole('navigation', { name: 'Main navigation' })
  await expect(navigation).toBeVisible()
  await navigation.getByRole('link', { name: 'Projects' }).click()
  await expect(navigation).toBeHidden()
  await expect(page).toHaveURL(/#projects$/)
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390)
  const repoStatus = page.locator('.repo-status')
  await expect(repoStatus).toContainText(/\d+ of \d+ public repositories/, { timeout: 20_000 })
  const total = Number((await repoStatus.innerText()).match(/of (\d+) public repositories/)?.[1])
  expect(total).toBeGreaterThan(0)
  await expect(page.locator('.repo-card')).toHaveCount(total)

  const download = page.waitForEvent('download')
  await page.getByRole('link', { name: 'Download CV' }).first().click()
  await expect.poll(async () => (await download).suggestedFilename()).toBe('Noreddine_EL_BAZ_PFE.pdf')
  const cv = await page.request.get(new URL('Noreddine_EL_BAZ_PFE.pdf', site).href)
  expect(cv.ok()).toBe(true)
  expect((await cv.body()).subarray(0, 4).toString()).toBe('%PDF')
  const shareImage = await page.request.get(new URL('social-card.png', site).href)
  expect(shareImage.ok()).toBe(true)
  expect(shareImage.headers()['content-type']).toContain('image/png')
  expect(errors).toEqual([])
})

test('refreshes every minute and on visibility return without retaining removed repositories', async ({ page }) => {
  let name = 'initial-project'
  let requests = 0
  await page.route(api, async route => {
    requests += 1
    await route.fulfill({
      json: [{
        id: requests, name, description: 'Repository fixture', language: 'C++',
        topics: ['networking'], stargazers_count: 2, forks_count: 1,
        updated_at: '2026-01-01T00:00:00Z', html_url: 'https://github.com/elbaznoreddine/' + name,
        homepage: null, has_pages: false, private: false, fork: false,
      }],
    })
  })

  await page.clock.install()
  await page.goto(site)
  await expect(page.getByRole('link', { name: 'initial-project', exact: true })).toBeVisible()
  name = 'refreshed-project'
  await page.clock.fastForward(60_001)
  await expect(page.getByRole('link', { name: 'refreshed-project', exact: true })).toBeVisible()
  await expect(page.getByRole('link', { name: 'initial-project', exact: true })).toHaveCount(0)

  name = 'return-to-tab'
  await page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')))
  await expect(page.getByRole('link', { name: 'return-to-tab', exact: true })).toBeVisible()

  await page.getByRole('searchbox', { name: 'Search' }).fill('no-match')
  await expect(page.getByText('No repositories match your filters.')).toBeVisible()
  await page.getByRole('searchbox', { name: 'Search' }).fill('networking')
  await page.getByRole('combobox', { name: 'Language', exact: true }).selectOption('C++')
  await expect(page.getByRole('link', { name: 'return-to-tab', exact: true })).toBeVisible()

  name = 'manual-refresh'
  await page.getByRole('button', { name: 'Refresh', exact: true }).click()
  await expect(page.getByRole('link', { name: 'manual-refresh', exact: true })).toBeVisible()
  await expect(page.getByRole('link', { name: 'return-to-tab', exact: true })).toHaveCount(0)
})

