import { expect, test } from '@playwright/test';
import { installPirloBridge } from './support/bridge';

test('Navigasi horizontal dan posisi respons mengikuti ukuran jendela dan pilihan pengguna', async ({page}) => {
  await installPirloBridge(page, '', 'windows/e2e');
  await page.setViewportSize({width: 1360, height: 820});
  await page.goto('/');
  const navigasi = page.getByRole('navigation', {name: 'Pirlo'});
  const panel = page.locator('.request-split').first();
  await expect(panel).toHaveClass(/split-right/, {timeout: 60000});
  await expect(navigasi).toBeVisible();
  const periksaMenu = async () => {
    const tombol = navigasi.getByRole('button');
    await expect(tombol).toHaveCount(11);
    for (const item of await tombol.all()) await expect(item).toBeInViewport({ratio: 0.99});
    const posisi = await tombol.evaluateAll(items => items.map(item => item.getBoundingClientRect().top));
    expect(Math.max(...posisi) - Math.min(...posisi)).toBeLessThan(3);
  };
  await periksaMenu();
  await page.setViewportSize({width: 900, height: 640});
  await expect(panel).not.toHaveClass(/split-right/);
  await periksaMenu();
  await page.setViewportSize({width: 1360, height: 820});
  await expect(panel).toHaveClass(/split-right/);
  await page.getByLabel('Show the response below the request').click();
  await expect(panel).not.toHaveClass(/split-right/);
  await page.getByLabel('Show the response beside the request').click();
  await expect(panel).toHaveClass(/split-right/);
  await page.getByLabel('Toggle sidebar').click();
  await expect(page.locator('.shell')).toHaveClass(/sidebar-hidden/);
  await navigasi.getByLabel('Collections').click();
  await expect(page.locator('.shell')).not.toHaveClass(/sidebar-hidden/);
});
