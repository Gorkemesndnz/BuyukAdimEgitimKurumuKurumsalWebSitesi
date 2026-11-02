import { chromium } from '@playwright/test';
import fs from 'fs';
import path from 'path';

const outDir = 'C:/myprofileweb/public/projects/buyukadim';
fs.mkdirSync(outDir, { recursive: true });

const pagesToCapture = [
  { url: 'http://localhost:3000/', file: '1.png', name: 'Ana Sayfa' },
  { url: 'http://localhost:3000/hizmetler', file: '2.png', name: 'Hizmetlerimiz' },
  { url: 'http://localhost:3000/hakkimizda', file: '3.png', name: 'Hakkımızda' },
  { url: 'http://localhost:3000/galeri', file: '4.png', name: 'Galeri' },
  { url: 'http://localhost:3000/iletisim', file: '5.png', name: 'İletişim' }
];

async function run() {
  console.log('Launching Chrome browser...');
  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true
  });

  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1
  });

  const page = await context.newPage();

  for (const item of pagesToCapture) {
    console.log(`Navigating to ${item.name} (${item.url})...`);
    await page.goto(item.url, { waitUntil: 'domcontentloaded', timeout: 30000 });
    // Bekleme süresi: animasyonlar, hydration ve görsellerin tam render olması için
    await page.waitForTimeout(3000);

    const targetPath = path.join(outDir, item.file);
    await page.screenshot({ path: targetPath, fullPage: false });
    console.log(`Saved screenshot: ${targetPath}`);
  }

  await browser.close();
  console.log('All screenshots captured successfully!');
}

run().catch(err => {
  console.error('Capture error:', err);
  process.exit(1);
});
