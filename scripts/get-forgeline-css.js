import puppeteer from 'puppeteer-core';
import fs from 'fs';

async function test() {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: 'new'
  });
  const page = await browser.newPage();
  await page.goto('https://forgeline.vercel.app/', { waitUntil: 'networkidle2' });
  
  const cssLinks = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('link[rel="stylesheet"]')).map(l => l.href);
  });
  console.log('CSS Links:', cssLinks);

  const headHtml = await page.evaluate(() => document.head.innerHTML);
  fs.writeFileSync('design/reference/forgeline_head.html', headHtml);

  // Grab the complete main page HTML structure so we can mirror its structure exactly
  const fullHtml = await page.evaluate(() => document.documentElement.outerHTML);
  fs.writeFileSync('design/reference/forgeline_page.html', fullHtml);

  await browser.close();
  console.log('Saved forgeline_head.html and forgeline_page.html');
}

test().catch(console.error);
