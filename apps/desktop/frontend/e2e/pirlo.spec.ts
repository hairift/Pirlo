import { expect, test } from '@playwright/test';
import { installPirloBridge } from './support/bridge';
import { docsScreenshotDir } from './support/config';
import { join } from 'node:path';

test('Pirlo menjaga isi editor saat tema dan aksesibilitas berubah', async ({page}) => {
  page.setDefaultTimeout(6500);
  await installPirloBridge(page, '', 'browser/e2e', false, null, { firstLaunch: true, preserveStorage: true });
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'no-preference' });
  await page.setViewportSize({width:1280,height:800});
  await page.goto('/');
  const foto = async (nama:string) => {
    if (docsScreenshotDir) await page.screenshot({path:join(docsScreenshotDir,nama+'.png'),scale:'css'});
  };
  const alamat = page.locator('#welcome-url');
  await expect(alamat).toBeVisible({timeout:60000});
  await alamat.fill('https://api.example.com/kucing/42');
  await foto('pirlo-terang');
  const tema = page.getByRole('button',{name:'Ganti tema'});
  await tema.click();
  await expect(page.locator('html')).toHaveAttribute('data-theme','dark');
  await page.waitForTimeout(450);
  await foto('pirlo-tinta');
  await page.waitForTimeout(1100);
  await expect(alamat).toHaveValue('https://api.example.com/kucing/42');
  await foto('pirlo-gelap');
  await page.getByRole('button',{name:'Aksesibilitas'}).click();
  await page.getByText(/Palet biru/).click();
  await page.getByText(/Kurangi gerakan/).click();
  await foto('pirlo-akses');
  await page.getByText('Kontras tinggi',{exact:true}).click();
  await page.getByRole('button',{name:'Selesai'}).click();
  await page.getByRole('button',{name:'Aksesibilitas'}).click();
  await page.keyboard.press('Escape');
  await expect(alamat).toBeVisible();
  await tema.click();
  await expect(page.locator('html')).toHaveAttribute('data-theme','light');
  await expect(page.locator('html')).toHaveAttribute('data-tenang','true');
  await expect(page.locator('html')).toHaveAttribute('data-kontras','true');
  expect(await page.evaluate(()=>document.documentElement.style.getPropertyValue('--tinta'))).toBe('');
  await alamat.press('Enter');
  await expect.poll(()=>page.evaluate(()=>window.__pirloE2E.sentRequests.at(-1)?.url)).toBe('https://api.example.com/kucing/42');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-warna','true');
});


