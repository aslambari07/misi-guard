import { expect, test } from '@playwright/test';

test('public read-only deployment boundary works with synthetic seed fallback', async ({ page }) => {
  test.skip(!process.env.MISI_GUARD_READ_ONLY, 'Run this deployment boundary check with MISI_GUARD_READ_ONLY=true.');
  const publicResponse = await page.goto('/');
  expect(publicResponse?.status()).toBe(200);
  await expect(page.getByRole('heading', { name: /Protect What Matters/i })).toBeVisible();

  const unauthenticatedApi = await page.request.get('/api/summary');
  expect(unauthenticatedApi.status()).toBe(401);
  const unauthenticatedMutation = await page.request.post('/api/assets', { data: {} });
  expect(unauthenticatedMutation.status()).toBe(401);

  await page.goto('/login');
  const authResponse = page.waitForResponse((response) => response.url().endsWith('/api/auth/demo') && response.request().method() === 'POST');
  await page.getByRole('button', { name: /Masuk ke demo environment/i }).click();
  expect((await authResponse).status()).toBe(200);
  await page.waitForURL(/\/dashboard$/);

  const summary = await page.evaluate(async () => {
    const response = await fetch('/api/summary');
    return { status: response.status, body: await response.json() };
  });
  expect(summary.status).toBe(200);
  expect(summary.body.metrics.totalAssets).toBe(20);

  const mutation = await page.evaluate(async () => {
    const response = await fetch('/api/assets', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({}) });
    return { status: response.status, body: await response.json() };
  });
  expect(mutation.status).toBe(405);
  expect(mutation.body.error).toMatch(/read-only/i);

  const directRoute = await page.goto('/dependency-map');
  expect(directRoute?.status()).toBe(200);
  await expect(page.getByText('Identity Server', { exact: true }).first()).toBeVisible();
});

test('Vercel runtime fails closed when the session token is missing', async ({ page }) => {
  test.skip(!process.env.MISI_GUARD_VERCEL_NO_TOKEN, 'Run this fail-closed check with MISI_GUARD_VERCEL_NO_TOKEN=1.');
  const publicResponse = await page.goto('/');
  expect(publicResponse?.status()).toBe(200);
  const authResponse = await page.request.post('/api/auth/demo');
  expect(authResponse.status()).toBe(503);
  await page.goto('/dashboard');
  await expect(page).toHaveURL(/\/login\?next=%2Fdashboard$/);
});
