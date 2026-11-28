import puppeteer from 'puppeteer-core';
import path from 'path';

async function testHeader() {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: 'new'
  });
  const page = await browser.newPage();
  const absLogo = path.resolve('src/assets/logo.png').replace(/\\/g, '/');

  await page.setViewport({ width: 1440, height: 400 });
  await page.setContent(`
    <!doctype html>
    <html>
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@800&family=Hanken+Grotesk:wght@600&display=swap" rel="stylesheet">
        <style>
          body { background: #EEEAE1; margin: 0; padding: 20px 40px; font-family: 'Hanken Grotesk', sans-serif; }
          .hdr {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 16px 28px;
            background: #EEEAE1;
            border-bottom: 1px solid rgba(22, 19, 15, 0.12);
            margin-bottom: 24px;
          }
          .brand {
            display: flex;
            align-items: center;
            gap: 12px;
            text-decoration: none;
            color: #16130F;
          }
          .brand-text {
            font-family: 'Big Shoulders Display', sans-serif;
            font-size: 28px;
            font-weight: 800;
            letter-spacing: 0.04em;
          }
          .nav-mock {
            display: flex;
            gap: 28px;
            text-transform: uppercase;
            font-size: 14px;
            font-weight: 700;
            color: #16130F;
          }
          .btn-mock {
            background: #16130F;
            color: #EEEAE1;
            font-weight: 800;
            padding: 12px 24px;
            border: 2px solid #16130F;
            font-size: 15px;
          }
        </style>
      </head>
      <body>
        <div style="font-weight: bold; margin-bottom: 8px;">Option A: Logo Image + BAKER ROOFING Text</div>
        <div class="hdr">
          <div class="brand">
            <img src="file:///${absLogo}" style="height: 42px; width: auto; object-fit: contain;" alt="Logo" />
            <span class="brand-text">BAKER ROOFING</span>
          </div>
          <div class="nav-mock">
            <span style="color: #FF4A1C;">Home</span>
            <span>Commercial</span>
            <span>Residential</span>
            <span>Services</span>
            <span>About</span>
            <span>Contact</span>
          </div>
          <div class="btn-mock">GET FREE AUDIT &rarr;</div>
        </div>

        <div style="font-weight: bold; margin-bottom: 8px;">Option B: Logo Image Only (clean emblem)</div>
        <div class="hdr">
          <div class="brand">
            <img src="file:///${absLogo}" style="height: 46px; width: auto; object-fit: contain;" alt="Logo" />
          </div>
          <div class="nav-mock">
            <span style="color: #FF4A1C;">Home</span>
            <span>Commercial</span>
            <span>Residential</span>
            <span>Services</span>
            <span>About</span>
            <span>Contact</span>
          </div>
          <div class="btn-mock">GET FREE AUDIT &rarr;</div>
        </div>
      </body>
    </html>
  `);

  await page.screenshot({ path: 'design/recreate/screenshots/header_logo_preview.png' });
  await browser.close();
  console.log('Saved header_logo_preview.png');
}

testHeader();
