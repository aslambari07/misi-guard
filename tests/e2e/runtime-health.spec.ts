import { expect, test } from '@playwright/test';

test('authenticated routes stay free of browser errors and failed requests', async ({ page }) => {
  test.setTimeout(180_000);
  const browserErrors: string[] = [];
  const failedRequests: string[] = [];
  page.on('console', (message) => { if (message.type() === 'error') browserErrors.push(message.text()); });
  page.on('pageerror', (error) => browserErrors.push(error.message));
  page.on('requestfailed', (request) => {
    const url = request.url();
    const errorText = request.failure()?.errorText ?? 'failed';
    // Next dev can abort an HMR asset while a route recompiles. These are not
    // application/API failures. Navigation also cancels stale RSC/prefetch
    // requests and the demo redirect cancels its completed POST fetch.
    if (errorText === 'net::ERR_ABORTED' || url.includes('/_next/static/webpack/') || url.includes('/_next/static/chunks/main-app.js?')) return;
    failedRequests.push(`${request.method()} ${url} · ${errorText}`);
  });

  await page.goto('/login');
  await page.getByRole('button', { name: /Masuk ke demo environment/i }).click();
  await expect(page).toHaveURL(/\/dashboard$/, { timeout: 20_000 });

  for (const route of ['/dashboard', '/assets', '/assets/ast-identity', '/dependency-map', '/risk-intelligence', '/impact-simulator', '/decision-center', '/audit-logs', '/reports', '/settings']) {
    await page.goto(route, { waitUntil: 'networkidle' });
    await expect(page.locator('.loading-state')).toHaveCount(0, { timeout: 20_000 });
  }

  expect(browserErrors, browserErrors.join('\n')).toEqual([]);
  expect(failedRequests, failedRequests.join('\n')).toEqual([]);
});
