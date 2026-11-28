import puppeteer from 'puppeteer-core';
import fs from 'fs';

async function fetchSubpages() {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: 'new'
  });
  const page = await browser.newPage();
  const pages = ['about.html', 'services.html', 'contact.html', 'projects.html'];
  for (const p of pages) {
    try {
      await page.goto(`https://forgeline.vercel.app/${p}`, { waitUntil: 'domcontentloaded' });
      const html = await page.evaluate(() => document.documentElement.outerHTML);
      fs.writeFileSync(`design/reference/forgeline_${p}`, html);
      console.log(`Saved forgeline_${p}`);
    } catch (e) {
      console.error(`Failed ${p}:`, e.message);
    }
  }
  await browser.close();
}

fetchSubpages();
