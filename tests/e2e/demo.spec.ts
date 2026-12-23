import { expect, test } from '@playwright/test';

const viewports = [
  { name: 'mobile-360x800', width: 360, height: 800 },
  { name: 'mobile-390x844', width: 390, height: 844 },
  { name: 'tablet-768x1024', width: 768, height: 1024 },
  { name: 'desktop-1440x900', width: 1440, height: 900 },
  { name: 'desktop-1920x1080', width: 1920, height: 1080 },
];

async function login(page: Parameters<typeof test>[0]['page']) {
  await page.goto('/login');
  await page.getByRole('button', { name: /Masuk ke demo environment/i }).click();
  await expect(page).toHaveURL(/\/dashboard$/, { timeout: 20_000 });
}

async function loginForViewportCapture(page: Parameters<typeof test>[0]['page']) {
  await page.goto('/login');
  const authResponse = page.waitForResponse((response) => response.url().endsWith('/api/auth/demo') && response.request().method() === 'POST');
  await page.getByRole('button', { name: /Masuk ke demo environment/i }).click();
  expect((await authResponse).status()).toBe(200);
  try {
    await page.waitForURL(/\/dashboard$/, { timeout: 20_000 });
  } catch {
    await page.goto('/dashboard', { waitUntil: 'networkidle' });
  }
  await expect(page.getByRole('heading', { name: /Security posture, with mission context/i })).toBeVisible({ timeout: 20_000 });
}

test('synthetic competition demo flow works end to end', async ({ page }) => {
  await login(page);

  await expect(page.getByRole('heading', { name: /Security posture, with mission context/i })).toBeVisible({ timeout: 20_000 });
  await page.goto('/assets');
  await expect(page.getByText('Identity Server', { exact: true }).first()).toBeVisible();
  await page.locator('a[href="/assets/ast-identity"]').click();
  await expect(page).toHaveURL(/\/assets\/ast-identity$/);
  await expect(page.getByRole('heading', { name: /Identity Server/i })).toBeVisible();

  await page.goto('/dependency-map');
  await expect(page.getByText('Identity Server', { exact: true }).first()).toBeVisible();
  const graphNode = page.locator('[data-graph-node]').first();
  await graphNode.focus();
  await graphNode.press('Enter');
  await expect(graphNode).toHaveClass(/selected/);
  await page.goto('/risk-intelligence');
  await expect(page.getByText('FINAL RISK SCORE', { exact: true }).first()).toBeVisible();

  await page.goto('/impact-simulator');
  await page.getByRole('button', { name: /Identity Service Disruption/i }).click();
  await page.getByRole('button', { name: /Execute impact simulation/i }).click();
  await expect(page.getByText(/assets impacted/i).first()).toBeVisible();
  await expect(page.getByText(/services impacted/i).first()).toBeVisible();

  await page.goto('/decision-center');
  await expect(page.getByText(/Prioritized decisions/i).first()).toBeVisible();

  await page.goto('/reports');
  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: /Export CSV/i }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toMatch(/^misi-guard-assets-\d{4}-\d{2}-\d{2}\.csv$/);

  await page.goto('/audit-logs');
  await expect(page.getByText(/Chain verified/i).first()).toBeVisible();
});

test('required pages have no horizontal overflow at target viewports', async ({ browser }) => {
  test.setTimeout(480_000);
  const routes = [
    '/login',
    '/dashboard',
    '/assets',
    '/assets/ast-identity',
    '/dependency-map',
    '/risk-intelligence',
    '/impact-simulator',
    '/decision-center',
    '/audit-logs',
    '/reports',
    '/settings',
  ];

  for (const viewport of viewports) {
    const context = await browser.newContext({ viewport: { width: viewport.width, height: viewport.height } });
    const page = await context.newPage();
    await loginForViewportCapture(page);
    for (const route of routes) {
      await page.goto(route, { waitUntil: 'networkidle' });
      await expect(page.locator('.loading-state'), `${route} remained in loading state at ${viewport.name}`).toHaveCount(0, { timeout: 20_000 });
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
      expect(overflow, `${route} overflows at ${viewport.name}`).toBe(false);
      const routeName = route.slice(1).replaceAll('/', '-') || 'root';
      await page.screenshot({ path: `artifacts/3d-ui-upgrade/${viewport.name}-${routeName}.png`, fullPage: true });
    }
    await context.close();
  }
});
