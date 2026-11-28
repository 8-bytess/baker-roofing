import puppeteer from 'puppeteer-core';
import fs from 'fs';
import path from 'path';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const TARGET_URL = 'https://forgeline.vercel.app/';
const OUTPUT_DIR = path.resolve('design/reference/screenshots');

if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

async function run() {
  console.log('Launching browser for Forgeline...');
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  
  // 1. Desktop 1440x900
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });
  console.log(`Navigating to ${TARGET_URL}...`);
  await page.goto(TARGET_URL, { waitUntil: 'networkidle2', timeout: 60000 });
  await new Promise(r => setTimeout(r, 2000)); // wait for transitions/fonts

  // Full page desktop
  console.log('Capturing desktop full page...');
  await page.screenshot({ path: path.join(OUTPUT_DIR, '01_desktop_fullpage.png'), fullPage: true });

  // Header / Navigation
  console.log('Capturing header/navigation...');
  const header = await page.$('header') || await page.$('nav');
  if (header) {
    await header.screenshot({ path: path.join(OUTPUT_DIR, '02_header_nav.png') });
  }

  // Hero section
  console.log('Capturing hero section...');
  await page.evaluate(() => window.scrollTo(0, 0));
  await new Promise(r => setTimeout(r, 500));
  await page.screenshot({
    path: path.join(OUTPUT_DIR, '03_hero_section.png'),
    clip: { x: 0, y: 0, width: 1440, height: 850 }
  });

  // Extract sections
  const sectionsInfo = await page.evaluate(() => {
    const sections = Array.from(document.querySelectorAll('section, main > div, [data-section]'));
    return sections.map((sec, i) => {
      const rect = sec.getBoundingClientRect();
      return {
        index: i,
        tagName: sec.tagName,
        id: sec.id,
        className: sec.className,
        top: rect.top + window.scrollY,
        left: rect.left,
        width: rect.width,
        height: rect.height,
        textSnippet: sec.innerText.slice(0, 80).replace(/\n/g, ' ')
      };
    }).filter(s => s.height > 80);
  });

  console.log(`Found ${sectionsInfo.length} major sections.`);
  
  // Capture section screenshots
  let secIdx = 4;
  for (const sec of sectionsInfo) {
    if (sec.height > 80 && sec.width > 200) {
      try {
        await page.evaluate((top) => window.scrollTo(0, top), sec.top);
        await new Promise(r => setTimeout(r, 400));
        await page.screenshot({
          path: path.join(OUTPUT_DIR, `${String(secIdx).padStart(2, '0')}_section_${sec.index}.png`),
          clip: {
            x: 0,
            y: Math.max(0, sec.top),
            width: 1440,
            height: Math.min(sec.height, 1200)
          }
        });
        secIdx++;
      } catch (err) {
        console.error(`Failed to capture section ${sec.index}:`, err.message);
      }
    }
  }

  // Footer
  console.log('Capturing footer...');
  const footer = await page.$('footer');
  if (footer) {
    await footer.screenshot({ path: path.join(OUTPUT_DIR, '10_footer.png') });
  } else {
    // scroll to bottom
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight - 600));
    await new Promise(r => setTimeout(r, 500));
    await page.screenshot({
      path: path.join(OUTPUT_DIR, '10_footer.png'),
      clip: { x: 0, y: Math.max(0, await page.evaluate(() => document.body.scrollHeight - 600)), width: 1440, height: 600 }
    });
  }

  // Tablet 768px
  console.log('Capturing tablet view (768px)...');
  await page.setViewport({ width: 768, height: 1024, deviceScaleFactor: 2 });
  await page.evaluate(() => window.scrollTo(0, 0));
  await new Promise(r => setTimeout(r, 1000));
  await page.screenshot({ path: path.join(OUTPUT_DIR, '11_tablet_fullpage.png'), fullPage: true });

  // Mobile 375px & 430px
  console.log('Capturing mobile view (375px)...');
  await page.setViewport({ width: 375, height: 812, deviceScaleFactor: 2 });
  await page.evaluate(() => window.scrollTo(0, 0));
  await new Promise(r => setTimeout(r, 1000));
  await page.screenshot({ path: path.join(OUTPUT_DIR, '12_mobile_375_fullpage.png'), fullPage: true });

  console.log('Capturing mobile view (430px)...');
  await page.setViewport({ width: 430, height: 932, deviceScaleFactor: 2 });
  await page.evaluate(() => window.scrollTo(0, 0));
  await new Promise(r => setTimeout(r, 1000));
  await page.screenshot({ path: path.join(OUTPUT_DIR, '13_mobile_430_fullpage.png'), fullPage: true });

  // Detailed style and architecture extraction
  console.log('Extracting design tokens, colors, typography, buttons, etc...');
  const designData = await page.evaluate(() => {
    const computed = window.getComputedStyle(document.body);
    const headings = Array.from(document.querySelectorAll('h1, h2, h3, h4')).map(h => {
      const s = window.getComputedStyle(h);
      return {
        tag: h.tagName,
        text: h.innerText.slice(0, 60),
        fontFamily: s.fontFamily,
        fontSize: s.fontSize,
        fontWeight: s.fontWeight,
        lineHeight: s.lineHeight,
        letterSpacing: s.letterSpacing,
        color: s.color
      };
    });

    const buttons = Array.from(document.querySelectorAll('button, a[class*="btn"], a[role="button"], a[class*="button"]')).map(b => {
      const s = window.getComputedStyle(b);
      return {
        text: b.innerText.trim(),
        tagName: b.tagName,
        className: b.className,
        backgroundColor: s.backgroundColor,
        color: s.color,
        borderRadius: s.borderRadius,
        padding: s.padding,
        border: s.border,
        fontSize: s.fontSize,
        fontWeight: s.fontWeight
      };
    });

    const allElements = Array.from(document.querySelectorAll('*'));
    const colorSet = new Set();
    const bgSet = new Set();
    const fontSet = new Set();

    allElements.forEach(el => {
      const cs = window.getComputedStyle(el);
      if (cs.color && cs.color !== 'rgba(0, 0, 0, 0)') colorSet.add(cs.color);
      if (cs.backgroundColor && cs.backgroundColor !== 'rgba(0, 0, 0, 0)') bgSet.add(cs.backgroundColor);
      if (cs.fontFamily) fontSet.add(cs.fontFamily);
    });

    return {
      title: document.title,
      bodyBackground: computed.backgroundColor,
      bodyColor: computed.color,
      bodyFontFamily: computed.fontFamily,
      headings: headings.slice(0, 15),
      buttons: buttons.slice(0, 10),
      colors: Array.from(colorSet).slice(0, 20),
      backgroundColors: Array.from(bgSet).slice(0, 20),
      fonts: Array.from(fontSet).slice(0, 10),
      htmlSnippet: document.body.innerHTML.slice(0, 2000)
    };
  });

  fs.writeFileSync(path.resolve('design/reference/tokens.json'), JSON.stringify(designData, null, 2));
  console.log('Design tokens saved to design/reference/tokens.json');

  await browser.close();
  console.log('Forgeline inspection finished successfully.');
}

run().catch(err => {
  console.error('Error during Forgeline inspection:', err);
  process.exit(1);
});
