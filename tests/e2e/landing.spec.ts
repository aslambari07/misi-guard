import { expect, test } from '@playwright/test';

const landingViewports = [
  { name: '360x800', width: 360, height: 800 },
  { name: '390x844', width: 390, height: 844 },
  { name: '768x1024', width: 768, height: 1024 },
  { name: '1440x900', width: 1440, height: 900 },
  { name: '1920x1080', width: 1920, height: 1080 },
];

test('public landing page is accessible without authentication', async ({ page }) => {
  const response = await page.goto('/');
  expect(response?.status()).toBe(200);
  await expect(page).toHaveURL(/\/$/);
  await expect(page).toHaveTitle(/Protect What Matters/i);
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', /Protect What Matters/i);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /asset intelligence/i);
  await expect(page.getByRole('heading', { name: /Protect What Matters/i })).toBeVisible();
  await expect(page.getByText('MISSION DEPENDENCY INTELLIGENCE', { exact: true })).toBeVisible();
  await expect(page.locator('.sidebar')).toHaveCount(0);
  await expect(page.getByRole('link', { name: /Explore Demo/i }).first()).toHaveAttribute('href', '/login');
  await expect(page.getByRole('link', { name: /Enter MISI-GUARD Demo/i })).toHaveAttribute('href', '/login');
  await expect(page.getByRole('button', { name: 'Focus Identity Server' }).first()).toBeVisible();
  await page.getByRole('button', { name: 'Focus Application Core' }).first().click();
  await expect(page.locator('.landing-map-selection').first()).toContainText('Application Core');

  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
  expect(overflow).toBe(false);

  await page.getByRole('link', { name: /Methodology/i }).first().click();
  await expect(page).toHaveURL(/#methodology$/);
  await expect(page.getByRole('heading', { name: /Risk That Can Be Explained/i })).toBeVisible();
});

test('landing navigation and protected-route boundary work on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.getByRole('button', { name: /Open navigation/i }).click();
  const primaryNavigation = page.getByRole('navigation', { name: 'Primary navigation' });
  await expect(primaryNavigation.getByRole('link', { name: 'Platform', exact: true })).toBeVisible();
  await primaryNavigation.getByRole('link', { name: 'Capabilities', exact: true }).click();
  await expect(page).toHaveURL(/#capabilities$/);
  await page.goto('/dashboard');
  await expect(page).toHaveURL(/\/login\?next=%2Fdashboard$/);
});

test('landing page remains readable without horizontal overflow at all requested viewports', async ({ browser }) => {
  for (const viewport of landingViewports) {
    const context = await browser.newContext({ viewport: { width: viewport.width, height: viewport.height } });
    const page = await context.newPage();
    await page.goto('/', { waitUntil: 'networkidle' });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    expect(overflow, `landing page overflows at ${viewport.name}`).toBe(false);
    await page.screenshot({ path: `artifacts/3d-ui-upgrade/landing-${viewport.name}.png`, fullPage: true });
    await context.close();
  }
});
