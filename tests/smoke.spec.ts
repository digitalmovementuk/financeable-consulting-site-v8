import type { Page } from '@playwright/test'
import { devices, expect, test } from '@playwright/test'

const heroHeading = 'Clarity for growing businesses.'
const featuresHeading = 'Three ways to get clarity before it becomes a problem.'
const processHeading = 'Review. Build. Decide.'
const mobileDevice = devices['Pixel 7']

async function openHomepage(page: Page) {
  await page.goto('/', { waitUntil: 'domcontentloaded' })

  await expect(
    page.getByRole('heading', {
      name: heroHeading,
    }),
  ).toBeVisible()
  await expect(page.locator('.v8-hero-video')).toBeVisible()
}

test('desktop hero video and anchor navigation keep key sections reachable', async ({ page }) => {
  await openHomepage(page)

  const header = page.locator('header').first()
  const headerNav = header.locator('nav')
  await expect(header).toBeVisible()
  await expect(headerNav).toBeVisible()

  await headerNav.getByRole('link', { name: 'Capabilities' }).click()
  await expect(
    page.getByRole('heading', {
      name: featuresHeading,
    }),
  ).toBeVisible()
  await expect(page.locator('#features')).toBeInViewport()
  await expect(header).toBeVisible()

  await headerNav.getByRole('link', { name: 'Journey' }).click()
  await expect(
    page.getByRole('heading', {
      name: processHeading,
    }),
  ).toBeVisible()
  await expect(page.locator('.v5-hero-consultation-card')).toBeVisible()
})

test.describe('mobile homepage', () => {
  test.use({
    viewport: mobileDevice.viewport,
    userAgent: mobileDevice.userAgent,
    deviceScaleFactor: mobileDevice.deviceScaleFactor,
    isMobile: mobileDevice.isMobile,
    hasTouch: mobileDevice.hasTouch,
  })

  test('mobile hides desktop nav but still exposes the stacked process journey', async ({ page }) => {
    await openHomepage(page)

    await expect(page.locator('header nav')).toBeHidden()
    await expect(page.getByRole('button', { name: 'Open navigation' })).toBeVisible()
    await expect(page.locator('.v8-hero-video')).toBeVisible()

    const journey = page.locator('#journey')
    await journey.scrollIntoViewIfNeeded()
    await expect(
      page.getByRole('heading', {
        name: processHeading,
      }),
    ).toBeVisible()
    await expect(page.locator('.v5-hero-consultation-card')).toBeVisible()
  })
})
