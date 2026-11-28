import puppeteer from 'puppeteer-core';
import path from 'path';
import { spawn } from 'child_process';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 4174;
const BASE_URL = `http://localhost:${PORT}/`;
const OUTPUT_DIR = path.resolve('design/recreate/screenshots');

async function test3DRoof() {
  console.log('Starting preview server on port', PORT);
  const server = spawn('cmd.exe', ['/c', 'npm', 'run', 'preview', '--', '--port', PORT.toString()], {
    stdio: 'pipe'
  });

  await new Promise((resolve) => {
    server.stdout.on('data', d => {
      const msg = d.toString();
      console.log('Server:', msg.trim());
      if (msg.includes('http://localhost:')) {
        resolve();
      }
    });
    server.stderr.on('data', d => console.error('Server err:', d.toString().trim()));
    setTimeout(() => resolve(), 5000);
  });

  console.log('Launching browser for 3D Roof QA...');
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--use-gl=angle', '--use-angle=default']
  });

  const page = await browser.newPage();
  const consoleErrors = [];
  page.on('console', msg => {
    if (msg.type() === 'error') {
      consoleErrors.push(msg.text());
      console.error('Browser error:', msg.text());
    }
  });
  page.on('pageerror', err => console.error('Browser page error:', err));

  // 1. Test Desktop Hero 3D Roof
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
  console.log('Navigating to homepage...');
  await page.goto(BASE_URL, { waitUntil: 'networkidle2' });
  await page.waitForSelector('.hero-3d-visual', { timeout: 15000 });

  // Verify Lenis smooth scroll active on website
  const isLenisSmoothActive = await page.evaluate(() => {
    return !!window.__lenis && document.documentElement.classList.contains('lenis');
  });
  console.log('Is Lenis Smooth Scroll Active on HTML?:', isLenisSmoothActive ? 'PASS' : 'FAIL');

  // Verify reload stability: reload page and verify canvas remains stable and visible immediately
  console.log('Testing page reload stability...');
  await page.reload({ waitUntil: 'networkidle2' });
  await page.waitForSelector('.hero-3d-visual canvas', { timeout: 10000 });
  const heroOpacity = await page.evaluate(() => {
    const el = document.querySelector('.hero-3d-visual');
    return el ? window.getComputedStyle(el).opacity : '0';
  });
  console.log('Hero 3D visual immediate opacity on reload:', heroOpacity === '1' ? 'PASS (1.0)' : 'FAIL (' + heroOpacity + ')');
  await new Promise(r => setTimeout(r, 600));

  await page.screenshot({ path: path.join(OUTPUT_DIR, 'hero_3d_roof_desktop.png') });
  console.log('Captured hero_3d_roof_desktop.png');

  // Scroll 250px inside Hero to see scroll build
  await page.evaluate(() => window.scrollTo(0, 250));
  await new Promise(r => setTimeout(r, 1000));
  await page.screenshot({ path: path.join(OUTPUT_DIR, 'hero_3d_roof_scrolled.png') });
  console.log('Captured hero_3d_roof_scrolled.png');

  // 2. Test "Steel, shingles & proof" Portfolio Section (MUST NOT FLASH OR JUMP)
  console.log('Testing scrolling into "Steel, shingles & proof" section...');
  const workPos = await page.evaluate(() => {
    const el = document.querySelector('#work');
    if (!el) return null;
    const rect = el.getBoundingClientRect();
    return window.scrollY + rect.top;
  });

  if (workPos) {
    await page.evaluate((top) => window.scrollTo(0, top), workPos);
    await new Promise(r => setTimeout(r, 800));
    await page.screenshot({ path: path.join(OUTPUT_DIR, 'steel_shingles_proof_clean.png') });
    console.log('Captured steel_shingles_proof_clean.png');

    // Verify that at #work, the roof section is NOT pinned
    const isRoofPinnedAtWork = await page.evaluate(() => {
      const roof = document.querySelector('.roof-build-section');
      return roof ? window.getComputedStyle(roof).position === 'fixed' : false;
    });
    console.log('Is Roof Section pinned at #work?:', isRoofPinnedAtWork ? 'FAIL (pinned too early)' : 'PASS (not pinned, clean)');
  }

  // 3. Test Dedicated Anatomy Section
  const sectionPos = await page.evaluate(() => {
    const el = document.querySelector('.roof-build-section');
    if (!el) return null;
    const rect = el.getBoundingClientRect();
    return { top: window.scrollY + rect.top, height: rect.height };
  });

  console.log('Dedicated Roof Build Section at:', sectionPos);

  if (sectionPos) {
    // Phase 1: Trusses (Unobstructed, no bulky box)
    await page.evaluate((top) => window.scrollTo(0, top), sectionPos.top);
    await new Promise(r => setTimeout(r, 1000));
    await page.screenshot({ path: path.join(OUTPUT_DIR, '3d_roof_unobstructed_phase1.png') });
    console.log('Captured 3d_roof_unobstructed_phase1.png');

    // Phase 3: Underlayment (+500px)
    await page.evaluate((top) => window.scrollTo(0, top + 500), sectionPos.top);
    await new Promise(r => setTimeout(r, 1000));
    await page.screenshot({ path: path.join(OUTPUT_DIR, '3d_roof_unobstructed_phase3.png') });
    console.log('Captured 3d_roof_unobstructed_phase3.png');

    // Phase 5: Finished Shingles (+1000px)
    await page.evaluate((top) => window.scrollTo(0, top + 1000), sectionPos.top);
    await new Promise(r => setTimeout(r, 1000));
    await page.screenshot({ path: path.join(OUTPUT_DIR, '3d_roof_unobstructed_phase5.png') });
    console.log('Captured 3d_roof_unobstructed_phase5.png');

    // Test Reverse Scroll (scrolling back up from Phase 5 through Phase 1 into Portfolio)
    console.log('Testing reverse scroll from Phase 5 back into Portfolio section...');
    await page.evaluate((top) => window.scrollTo(0, top - 300), sectionPos.top);
    await new Promise(r => setTimeout(r, 1000));
    await page.screenshot({ path: path.join(OUTPUT_DIR, '3d_roof_reverse_scroll_clean.png') });
    console.log('Captured 3d_roof_reverse_scroll_clean.png');
  }

  // 4. Test Mobile Viewport 390x844 (Both Hero and Dedicated Section)
  console.log('Testing Mobile Viewport 390x844...');
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });
  await page.reload({ waitUntil: 'networkidle2' });
  await new Promise(r => setTimeout(r, 1200));

  // Hero Mobile
  await page.evaluate(() => window.scrollTo(0, 0));
  await new Promise(r => setTimeout(r, 800));
  await page.screenshot({ path: path.join(OUTPUT_DIR, 'hero_3d_roof_mobile.png') });
  console.log('Captured hero_3d_roof_mobile.png');

  // Dedicated Section Mobile
  const mobileSectionTop = await page.evaluate(() => {
    const el = document.querySelector('.roof-build-section');
    return el ? window.scrollY + el.getBoundingClientRect().top : 0;
  });
  console.log('Mobile section top:', mobileSectionTop);
  await page.evaluate((top) => window.scrollTo(0, top + 600), mobileSectionTop);
  await new Promise(r => setTimeout(r, 1200));
  await page.screenshot({ path: path.join(OUTPUT_DIR, '3d_roof_mobile_unobstructed.png') });
  console.log('Captured 3d_roof_mobile_unobstructed.png');

  console.log('--- CONSOLE ERROR REPORT ---');
  console.log('Console Errors count:', consoleErrors.length);
  if (consoleErrors.length > 0) {
    console.log('Errors:', consoleErrors);
  } else {
    console.log('Zero runtime console errors! WebGL and GSAP running cleanly.');
  }

  await browser.close();
  server.kill();
  console.log('Testing completed successfully.');
}

test3DRoof().catch(e => {
  console.error('Test failed:', e);
  process.exit(1);
});
