import puppeteer from 'puppeteer-core';
import fs from 'fs';
import path from 'path';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const OUTPUT_DIR = path.resolve('design/recreate/screenshots');

async function run() {
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1.5 });

  const extraPages = [
    { name: 'contact_real', url: 'https://baker-roofing.com/contact/' },
    { name: 'reviews_real', url: 'https://baker-roofing.com/reviews/' },
    { name: 'construction_real', url: 'https://baker-roofing.com/construction/' }
  ];

  const results = [];

  for (const item of extraPages) {
    console.log(`Inspecting ${item.name} (${item.url})...`);
    try {
      await page.goto(item.url, { waitUntil: 'domcontentloaded', timeout: 45000 });
      await new Promise(r => setTimeout(r, 2000));

      const screenshotName = `orig_${item.name}.png`;
      await page.screenshot({ path: path.join(OUTPUT_DIR, screenshotName), fullPage: false });

      const data = await page.evaluate((name, url) => {
        return {
          name,
          url,
          title: document.title,
          h1: Array.from(document.querySelectorAll('h1')).map(h => h.innerText.trim()).filter(Boolean),
          h2: Array.from(document.querySelectorAll('h2')).map(h => h.innerText.trim()).filter(Boolean),
          h3: Array.from(document.querySelectorAll('h3')).map(h => h.innerText.trim()).filter(Boolean),
          paragraphs: Array.from(document.querySelectorAll('p, li, blockquote')).map(p => p.innerText.trim()).filter(t => t.length > 20).slice(0, 30)
        };
      }, item.name, item.url);

      results.push(data);
    } catch (e) {
      console.error(`Failed ${item.url}:`, e.message);
    }
  }

  // Append to baker_extracted.json
  const existing = JSON.parse(fs.readFileSync('design/recreate/baker_extracted.json', 'utf8'));
  existing.extraPages = results;
  fs.writeFileSync('design/recreate/baker_extracted.json', JSON.stringify(existing, null, 2));

  await browser.close();
  console.log('Extra Baker pages captured successfully.');
}

run();
