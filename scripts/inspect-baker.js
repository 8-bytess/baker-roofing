import puppeteer from 'puppeteer-core';
import fs from 'fs';
import path from 'path';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const TARGET_URL = 'https://baker-roofing.com/';
const OUTPUT_DIR = path.resolve('design/recreate/screenshots');

if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

async function run() {
  console.log('Launching browser for Baker Roofing...');
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1.5 });

  console.log(`Navigating to ${TARGET_URL}...`);
  try {
    await page.goto(TARGET_URL, { waitUntil: 'networkidle2', timeout: 60000 });
  } catch (e) {
    console.log('Fallback to domcontentloaded...');
    await page.goto(TARGET_URL, { waitUntil: 'domcontentloaded', timeout: 60000 });
  }
  await new Promise(r => setTimeout(r, 3000));

  // Extract navigation links and page title
  const siteInfo = await page.evaluate(() => {
    const navLinks = Array.from(document.querySelectorAll('header a, nav a, .nav a, .menu a')).map(a => ({
      text: a.innerText.trim(),
      href: a.href
    })).filter(l => l.text && l.href && l.href.includes('baker-roofing.com'));

    const phone = Array.from(document.querySelectorAll('a[href^="tel:"]')).map(a => a.innerText.trim() || a.href);
    const address = document.querySelector('footer address, .footer-address, footer')?.innerText || '';

    return {
      title: document.title,
      navLinks: navLinks.slice(0, 40),
      phone: [...new Set(phone)],
      addressSnippet: address.slice(0, 500)
    };
  });

  console.log('Discovered Site Info:', siteInfo.title);
  console.log('Discovered Phone Numbers:', siteInfo.phone);

  // Capture original homepage desktop full page
  console.log('Capturing original homepage desktop full page...');
  await page.screenshot({ path: path.join(OUTPUT_DIR, 'orig_01_homepage_desktop.png'), fullPage: true });

  // Header and Hero
  console.log('Capturing original header and hero...');
  await page.screenshot({
    path: path.join(OUTPUT_DIR, 'orig_02_hero_section.png'),
    clip: { x: 0, y: 0, width: 1440, height: 800 }
  });

  // Mobile 375px
  console.log('Capturing original mobile 375px...');
  await page.setViewport({ width: 375, height: 812, deviceScaleFactor: 1.5 });
  await page.evaluate(() => window.scrollTo(0, 0));
  await new Promise(r => setTimeout(r, 1000));
  await page.screenshot({ path: path.join(OUTPUT_DIR, 'orig_03_homepage_mobile_375.png'), fullPage: true });

  // Reset viewport
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1.5 });

  // Extract primary pages to analyze (Services, About, Commercial, Residential, Contact)
  const targetSubpages = [
    { name: 'commercial', url: 'https://baker-roofing.com/commercial-roofing/' },
    { name: 'residential', url: 'https://baker-roofing.com/residential-roofing/' },
    { name: 'about', url: 'https://baker-roofing.com/about-us/' },
    { name: 'contact', url: 'https://baker-roofing.com/contact-us/' },
    { name: 'roof_repair', url: 'https://baker-roofing.com/roof-repair/' }
  ];

  const extractedPagesData = [];

  // Also extract homepage content
  const homeData = await page.evaluate(() => {
    return {
      name: 'home',
      url: window.location.href,
      h1: Array.from(document.querySelectorAll('h1')).map(h => h.innerText.trim()),
      h2: Array.from(document.querySelectorAll('h2')).map(h => h.innerText.trim()),
      h3: Array.from(document.querySelectorAll('h3')).map(h => h.innerText.trim()),
      bodyText: document.body.innerText.slice(0, 5000)
    };
  });
  extractedPagesData.push(homeData);

  for (let i = 0; i < targetSubpages.length; i++) {
    const item = targetSubpages[i];
    console.log(`Inspecting page: ${item.name} (${item.url})...`);
    try {
      await page.goto(item.url, { waitUntil: 'domcontentloaded', timeout: 45000 });
      await new Promise(r => setTimeout(r, 2000));

      const screenshotName = `orig_${String(i + 4).padStart(2, '0')}_${item.name}.png`;
      await page.screenshot({ path: path.join(OUTPUT_DIR, screenshotName), fullPage: false });

      const pData = await page.evaluate((name, url) => {
        return {
          name,
          url,
          title: document.title,
          h1: Array.from(document.querySelectorAll('h1')).map(h => h.innerText.trim()).filter(Boolean),
          h2: Array.from(document.querySelectorAll('h2')).map(h => h.innerText.trim()).filter(Boolean),
          h3: Array.from(document.querySelectorAll('h3')).map(h => h.innerText.trim()).filter(Boolean),
          paragraphs: Array.from(document.querySelectorAll('p, li')).map(p => p.innerText.trim()).filter(t => t.length > 30).slice(0, 25)
        };
      }, item.name, item.url);

      extractedPagesData.push(pData);
    } catch (e) {
      console.error(`Failed to scrape ${item.url}:`, e.message);
    }
  }

  fs.writeFileSync(path.resolve('design/recreate/baker_extracted.json'), JSON.stringify({ siteInfo, extractedPagesData }, null, 2));
  console.log('Baker content saved to design/recreate/baker_extracted.json');

  await browser.close();
  console.log('Baker Roofing inspection finished.');
}

run().catch(err => {
  console.error('Fatal error during Baker inspection:', err);
  process.exit(1);
});
