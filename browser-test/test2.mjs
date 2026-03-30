import puppeteer from 'puppeteer';
(async () => {
  try {
    const browser = await puppeteer.launch();
    const page = await browser.newPage();
    page.on('console', msg => console.log('PAGE LOG:', msg.text()));
    page.on('pageerror', err => console.log('PAGE ERROR:', err.toString()));
    console.log("Navigating to pdf-editor...");
    await page.goto('http://localhost:3000/dashboard/tools/pdf-editor', { waitUntil: 'load' });
    console.log("Navigating to video-editor...");
    await page.goto('http://localhost:3000/dashboard/tools/video-editor', { waitUntil: 'load' });
    console.log("Navigating to image-converter...");
    await page.goto('http://localhost:3000/dashboard/tools/image-converter', { waitUntil: 'load' });
    await browser.close();
    console.log("Done");
  } catch (err) {
    console.error("Puppeteer run failed:", err);
  }
})();
