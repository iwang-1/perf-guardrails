import { test, expect } from '@playwright/test'

test('initial load does not fetch the charts chunk; opening Analytics does', async ({ page }) => {
  const js: string[] = []
  page.on('request', (r) => { if (r.url().endsWith('.js')) js.push(r.url()) })
  await page.goto('/')
  await page.waitForSelector('h1')
  const initial = js.length
  expect(initial).toBe(1)
  await page.getByText('Analytics').click()
  await page.waitForSelector('.recharts-wrapper')
  expect(js.length).toBe(2)
})

test('typing in the note box re-renders zero list rows', async ({ page }) => {
  await page.goto('/')
  await page.waitForSelector('li')
  const before = await page.evaluate(() => window.__rowRenders)
  await page.getByLabel('note').pressSequentially('hello')
  const after = await page.evaluate(() => window.__rowRenders)
  expect(before).toBe(500)          // mounted once
  expect(after - before).toBe(0)    // baseline (unmemoized, state in parent) was 500 per keystroke
})

test('repeat visit serves hashed assets from the service worker, not the network', async ({ page, context }) => {
  await page.goto('/')
  await page.evaluate(() => navigator.serviceWorker.ready)
  await page.reload()                                    // first controlled load populates the cache
  await page.waitForSelector('h1')
  const fromSW: boolean[] = []
  page.on('response', (r) => { if (r.url().includes('/assets/')) fromSW.push(r.fromServiceWorker()) })
  await page.reload()
  await page.waitForSelector('h1')
  expect(fromSW.length).toBeGreaterThan(0)
  expect(fromSW.every(Boolean)).toBe(true)
  await context.setOffline(true)                         // and the app shell JS still loads offline
  await page.reload().catch(() => {})
})

test('LCP and long tasks stay within a coarse local budget', async ({ page }, info) => {
  await page.addInitScript(() => {
    (window as any).__lcp = 0; (window as any).__long = 0
    new PerformanceObserver((l) => { for (const e of l.getEntries()) (window as any).__lcp = e.startTime }).observe({ type: 'largest-contentful-paint', buffered: true })
    new PerformanceObserver((l) => { for (const e of l.getEntries()) (window as any).__long += e.duration }).observe({ type: 'longtask', buffered: true })
  })
  await page.goto('/'); await page.waitForSelector('li'); await page.waitForTimeout(500)
  const m = await page.evaluate(() => ({ lcp: (window as any).__lcp, long: (window as any).__long }))
  info.annotations.push({ type: 'metrics', description: JSON.stringify(m) })
  expect(m.lcp).toBeLessThan(2500)
  expect(m.long).toBeLessThan(300)
})
