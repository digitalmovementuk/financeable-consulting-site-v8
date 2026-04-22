import { expect, test } from '@playwright/test'

test('v7/v2 loads with the hero video and stronger hero CTA', async ({ page }) => {
  await page.goto('/v7/v2/')

  await expect(
    page.getByRole('heading', {
      name: 'Clarity for growing businesses.',
    }),
  ).toBeVisible()

  await expect(page.locator('.v7-hero-video')).toBeVisible()
  await expect(page.locator('.v5-hero-consultation-card')).toBeVisible()
  await expect(page.locator('.v5-hero-consultation-card').getByText("Let's talk")).toBeVisible()
  await expect(
    page.locator('.v5-hero-consultation-card').getByRole('heading', { name: 'Book a consultation' }),
  ).toHaveCount(0)
})
