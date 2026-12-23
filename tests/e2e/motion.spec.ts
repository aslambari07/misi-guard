import { expect, test } from '@playwright/test';

test('landing exposes motion surfaces and keeps the reduced-motion fallback usable', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('[data-motion-ready="true"]').first()).toBeVisible();
  await expect(page.locator('[data-motion-reveal]').first()).toBeVisible();

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.reload();
  await expect(page.locator('[data-motion-state="reduced"]').first()).toBeVisible();
  await expect(page.getByRole('heading', { name: /Protect What Matters/i })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1)).toBe(false);
});
