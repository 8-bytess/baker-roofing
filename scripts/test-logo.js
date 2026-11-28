import puppeteer from 'puppeteer-core';
import path from 'path';

async function test() {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: 'new'
  });
  const page = await browser.newPage();
  const absPath = path.resolve('src/assets/logo.png').replace(/\\/g, '/');
  await page.setContent(`
    <html>
      <body style="background: #EEEAE1; margin: 40px; font-family: sans-serif;">
        <h3>Header Light Canvas (#EEEAE1)</h3>
        <div style="background: #EEEAE1; padding: 16px; border: 1px solid #ccc; display: flex; align-items: center; gap: 12px;">
          <img src="file:///${absPath}" style="height: 48px; width: auto; object-fit: contain;" alt="Logo" />
          <span style="font-family: 'Big Shoulders Display', sans-serif; font-size: 26px; font-weight: 800; color: #16130F; letter-spacing: 0.04em;">BAKER ROOFING</span>
        </div>
        <h3 style="margin-top: 30px;">Header Standalone Logo Only</h3>
        <div style="background: #EEEAE1; padding: 16px; border: 1px solid #ccc;">
          <img src="file:///${absPath}" style="height: 48px; width: auto; object-fit: contain;" alt="Logo" />
        </div>
        <h3 style="margin-top: 30px;">Footer Dark Canvas (#16130F)</h3>
        <div style="background: #16130F; padding: 16px; display: flex; align-items: center; gap: 12px;">
          <img src="file:///${absPath}" style="height: 48px; width: auto; object-fit: contain;" alt="Logo" />
          <span style="font-family: 'Big Shoulders Display', sans-serif; font-size: 26px; font-weight: 800; color: #EEEAE1; letter-spacing: 0.04em;">BAKER ROOFING</span>
        </div>
      </body>
    </html>
  `);
  await page.screenshot({ path: 'design/recreate/screenshots/logo_check.png' });
  await browser.close();
  console.log('Saved logo_check.png');
}

test();
