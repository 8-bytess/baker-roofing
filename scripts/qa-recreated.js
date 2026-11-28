import puppeteer from 'puppeteer-core';
import path from 'path';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const BASE_URL = 'http://localhost:4173/';
const OUTPUT_DIR = path.resolve('design/recreate/screenshots');

const breakpoints = [
  { name: 'recreated_1920_desktop.png', width: 1920, height: 1080 },
  { name: 'recreated_1440_desktop.png', width: 1440, height: 900 },
  { name: 'recreated_1024_laptop.png', width: 1024, height: 768 },
  { name: 'recreated_768_tablet.png', width: 768, height: 1024 },
  { name: 'recreated_430_mobile.png', width: 430, height: 932 },
  { name: 'recreated_375_mobile.png', width: 375, height: 812 }
];

const pagesToTest = [
  { name: 'recreated_page_commercial.png', hash: '#commercial' },
  { name: 'recreated_page_residential.png', hash: '#residential' },
  { name: 'recreated_page_services.png', hash: '#services' },
  { name: 'recreated_page_about.png', hash: '#about' },
  { name: 'recreated_page_contact.png', hash: '#contact' }
];

async function runQA() {
  console.log('Launching browser for QA...');
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  const consoleErrors = [];
  page.on('console', msg => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });

  // 1. Test breakpoints on Homepage
  for (const bp of breakpoints) {
    console.log(`Testing viewport ${bp.width}x${bp.height}...`);
    await page.setViewport({ width: bp.width, height: bp.height, deviceScaleFactor: 1.5 });
    await page.goto(BASE_URL, { waitUntil: 'networkidle2' });
    await new Promise(r => setTimeout(r, 800));

    // Check horizontal scroll
    const hasHorizontalOverflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > window.innerWidth;
    });

    console.log(`Viewport ${bp.width}px horizontal overflow: ${hasHorizontalOverflow ? 'FAIL' : 'PASS'}`);

    await page.screenshot({
      path: path.join(OUTPUT_DIR, bp.name),
      fullPage: true
    });
    console.log(`Saved screenshot: ${bp.name}`);
  }

  // 2. Test subpages
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1.5 });
  for (const p of pagesToTest) {
    console.log(`Testing subpage ${p.hash}...`);
    await page.goto(`${BASE_URL}${p.hash}`, { waitUntil: 'networkidle2' });
    await new Promise(r => setTimeout(r, 600));

    await page.screenshot({
      path: path.join(OUTPUT_DIR, p.name),
      fullPage: false
    });
    console.log(`Saved subpage screenshot: ${p.name}`);
  }

  // 3. Test interactive hamburger menu on mobile
  console.log('Testing mobile navigation drawer...');
  await page.setViewport({ width: 375, height: 812, deviceScaleFactor: 1.5 });
  await page.goto(BASE_URL, { waitUntil: 'networkidle2' });
  const burgerBtn = await page.$('.burger');
  if (burgerBtn) {
    await burgerBtn.click();
    await new Promise(r => setTimeout(r, 500));
    await page.screenshot({
      path: path.join(OUTPUT_DIR, 'recreated_mobile_drawer_open.png'),
      fullPage: false
    });
    console.log('Saved mobile drawer screenshot');
  }

  console.log('--- QA REPORT ---');
  console.log('Total Console Errors:', consoleErrors.length);
  if (consoleErrors.length > 0) {
    console.error('Errors found:', consoleErrors);
  } else {
    console.log('Zero console errors! Clean runtime.');
  }

  await browser.close();
  console.log('QA finished successfully.');
}

runQA().catch(err => {
  console.error('QA script error:', err);
  process.exit(1);
});
