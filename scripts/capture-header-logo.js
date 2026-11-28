import puppeteer from 'puppeteer-core';
import path from 'path';

async function captureHeader() {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: 'new'
  });
  const page = await browser.newPage();
  
  // Desktop
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });
  await page.goto('http://localhost:4173/', { waitUntil: 'networkidle2' });
  await new Promise(r => setTimeout(r, 600));

  await page.screenshot({
    path: path.resolve('design/recreate/screenshots/header_with_logo_desktop.png'),
    clip: { x: 0, y: 0, width: 1440, height: 160 }
  });

  // Also full hero context
  await page.screenshot({
    path: path.resolve('design/recreate/screenshots/hero_with_logo_desktop.png'),
    clip: { x: 0, y: 0, width: 1440, height: 800 }
  });

  // Mobile
  await page.setViewport({ width: 375, height: 812, deviceScaleFactor: 2 });
  await page.goto('http://localhost:4173/', { waitUntil: 'networkidle2' });
  await new Promise(r => setTimeout(r, 600));

  await page.screenshot({
    path: path.resolve('design/recreate/screenshots/header_with_logo_mobile.png'),
    clip: { x: 0, y: 0, width: 375, height: 120 }
  });

  await browser.close();
  console.log('Saved header_with_logo screenshots successfully.');
}

captureHeader();
