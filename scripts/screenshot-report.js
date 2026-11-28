// Prend une capture d'écran du rapport HTML Playwright
const { chromium } = require('@playwright/test');
const path = require('path');
const { pathToFileURL } = require('url');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });

  // Ouvre le rapport généré dans playwright-report/index.html
  const reportUrl = pathToFileURL(path.resolve('playwright-report', 'index.html')).href;
  await page.goto(reportUrl);

  // Attend que la liste des tests soit affichée
  await page.waitForSelector('text=booking-api.spec.ts');

  // Sauvegarde la capture dans le dossier docs/
  await page.screenshot({ path: 'docs/rapport-playwright.png', fullPage: true });

  await browser.close();
  console.log('Capture enregistrée : docs/rapport-playwright.png');
})();