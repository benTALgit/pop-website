// Renders the endorsers and champions share graphics from tools/pay-toolkit/supporters.html, which reads both
// lists from pay/index.html. Re-run after adding a champion or endorser to the campaign page.
// Run from the repo root with a static server on :8765 (python3 -m http.server 8765):
//   node tools/pay-toolkit/render-supporters.js
// Writes pay/toolkit/supporters/pop-endorsers.png and pop-champions.png at 2x (2400 px wide).
// Uses the Inter font if installed (the original email graphics did), otherwise Libre Franklin / system sans.
const path = require('path');
const { chromium } = require(process.env.PLAYWRIGHT || 'playwright');
const OUT = path.join(__dirname, '..', '..', 'pay', 'toolkit', 'supporters');
(async () => {
  const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME, args: ['--no-sandbox'] } : {});
  for (const show of ['endorsers', 'champions']) {
    const page = await browser.newPage({ viewport: { width: 1200, height: 900 }, deviceScaleFactor: 2 });
    await page.goto(`http://localhost:8765/tools/pay-toolkit/supporters.html?show=${show}`, { waitUntil: 'networkidle' });
    await page.waitForSelector('body[data-ready]');
    await page.screenshot({ path: path.join(OUT, `pop-${show}.png`), fullPage: true });
    console.log('wrote', `pop-${show}.png`);
    await page.close();
  }
  await browser.close();
})();
