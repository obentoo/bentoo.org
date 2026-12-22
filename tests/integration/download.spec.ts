// The download page over tests/fixtures/releases (playwright.config.ts).
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const BASE = 'https://downloads.obentoo.org/releases/2026.10.11/';

for (const route of ['/download/', '/pt/download/', '/es/download/', '/ru/download/', '/zh/download/']) {
  test(`${route} lists the newest release and has no a11y violation`, async ({ page }) => {
    const res = await page.goto(route, { waitUntil: 'domcontentloaded' });
    expect(res?.status()).toBe(200);
    const links = await page.locator('a.dl-button').evaluateAll((els) => els.map((e) => e.getAttribute('href')));
    expect(links).toEqual([
      `${BASE}bentoo-2026.10.11-minimal-systemd-v3.iso`,
      `${BASE}bentoo-2026.10.11-kde-systemd-v3.iso`,
    ]);
    await expect(page.locator('[data-flavor="kde"] .dl-sum code')).toHaveText('1'.repeat(64));
    await expect(page.locator('.dl-fingerprint')).toHaveText('16FE 1955 8E64 E6A4 8EF8 5803 C06A 6591 6B94 5E2F');
    await expect(page.getByText('sha256sum -c --ignore-missing SHA256SUMS')).toBeVisible();
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', new RegExp(`${route}$`));
    const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
    expect(axe.violations).toEqual([]);
  });
}

test('the download page does not scroll sideways on a phone', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto('/ru/download/');
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);
});
