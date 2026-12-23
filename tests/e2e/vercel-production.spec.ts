import { mkdirSync } from 'node:fs';
import { expect, test } from '@playwright/test';

const viewports = [
  { name: '360x800', width: 360, height: 800 },
  { name: '390x844', width: 390, height: 844 },
  { name: '768x1024', width: 768, height: 1024 },
  { name: '1440x900', width: 1440, height: 900 },
  { name: '1920x1080', width: 1920, height: 1080 },
];

const routes = [
  { name: 'dashboard', path: '/dashboard' },
  { name: 'assets', path: '/assets' },
  { name: 'asset-detail-identity', path: '/assets/ast-identity' },
  { name: 'dependency-map', path: '/dependency-map' },
  { name: 'risk-intelligence', path: '/risk-intelligence' },
  { name: 'impact-simulator', path: '/impact-simulator' },
  { name: 'decision-center', path: '/decision-center' },
  { name: 'audit-logs', path: '/audit-logs' },
  { name: 'reports', path: '/reports' },
  { name: 'settings', path: '/settings' },
];

test('production Vercel demo is reachable, protected, read-only, and responsive', async ({ browser }) => {
  test.setTimeout(480_000);
  mkdirSync('artifacts/vercel-production-final/production-screenshots', { recursive: true });

  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];
  const failedRequests: string[] = [];

  for (const viewport of viewports) {
    const context = await browser.newContext({ viewport: { width: viewport.width, height: viewport.height } });
    const page = await context.newPage();
    page.on('console', (message) => { if (message.type() === 'error') consoleErrors.push(`${viewport.name}: ${message.text()}`); });
    page.on('pageerror', (error) => pageErrors.push(`${viewport.name}: ${error.message}`));
    page.on('requestfailed', (request) => {
      const failure = request.failure()?.errorText ?? '';
      if (!failure.includes('ERR_ABORTED')) failedRequests.push(`${viewport.name}: ${request.method()} ${request.url()} ${failure}`);
    });

    const landingResponse = await page.goto('/', { waitUntil: 'networkidle' });
    expect(landingResponse?.status(), `landing status at ${viewport.name}`).toBe(200);
    await expect(page.getByRole('heading', { name: /Protect What Matters/i })).toBeVisible({ timeout: 30_000 });
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://misi-guard.vercel.app');
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', /misi-guard\.vercel\.app/);
    expect(await page.locator('body').innerText()).not.toContain('localhost:3000');
    await page.screenshot({ path: `artifacts/vercel-production-final/production-screenshots/${viewport.name}-landing.png`, fullPage: true });

    const unauthenticatedPage = await page.goto('/dashboard', { waitUntil: 'networkidle' });
    expect(unauthenticatedPage?.status(), `protected redirect status at ${viewport.name}`).toBe(200);
    await expect(page).toHaveURL(/\/login\?next=%2Fdashboard$/);

    await page.getByRole('button', { name: /Masuk ke demo environment/i }).click();
    await expect(page).toHaveURL(/\/dashboard$/, { timeout: 30_000 });
    await expect(page.getByRole('heading', { name: /Security posture, with mission context/i })).toBeVisible({ timeout: 30_000 });

    for (const apiPath of ['/api/summary', '/api/assets', '/api/dependencies', '/api/audit', '/api/simulations', '/api/recommendations']) {
      const response = await page.request.get(apiPath);
      expect(response.status(), `${apiPath} at ${viewport.name}`).toBe(200);
    }

    const mutation = await page.request.post('/api/assets', { data: { name: 'Synthetic forbidden write' } });
    expect(mutation.status(), `read-only mutation status at ${viewport.name}`).toBe(405);
    expect((await mutation.json()).error).toMatch(/read-only/i);

    for (const route of routes) {
      const response = await page.goto(route.path, { waitUntil: 'networkidle' });
      expect(response?.status(), `${route.path} at ${viewport.name}`).toBe(200);
      await expect(page.locator('.loading-state'), `${route.path} loading state at ${viewport.name}`).toHaveCount(0, { timeout: 30_000 });
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
      expect(overflow, `${route.path} horizontal overflow at ${viewport.name}`).toBe(false);
      await page.screenshot({ path: `artifacts/vercel-production-final/production-screenshots/${viewport.name}-${route.name}.png`, fullPage: true });
    }

    await context.close();
  }

  expect(consoleErrors, 'production console errors').toEqual([]);
  expect(pageErrors, 'production page errors').toEqual([]);
  expect(failedRequests, 'production failed requests').toEqual([]);
});
