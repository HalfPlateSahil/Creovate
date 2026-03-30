import puppeteer from 'puppeteer';
(async () => {
  try {
    const browser = await puppeteer.launch();
    const page = await browser.newPage();
    page.on('console', msg => console.log('PAGE LOG:', msg.text()));
    page.on('pageerror', err => console.log('PAGE ERROR:', err.toString()));
    console.log("Navigating to dashboard...");
    await page.goto('http://localhost:3000/dashboard', { waitUntil: 'load' });
    console.log("Navigating to headline-generator...");
    await page.goto('http://localhost:3000/dashboard/tools/headline-generator', { waitUntil: 'load' });
    await browser.close();
    console.log("Done");
  } catch (err) {
    console.error("Puppeteer run failed:", err);
  }
})();
