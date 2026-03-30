import puppeteer from 'puppeteer';

(async () => {
  try {
    const browser = await puppeteer.launch();
    const page = await browser.newPage();
    
    page.on('console', msg => {
      if (msg.type() === 'error') {
        console.log('BROWSER CONSOLE ERROR:', msg.text());
      }
    });
    
    page.on('pageerror', err => {
      console.log('BROWSER PAGE ERROR:', err.message);
    });

    const urls = [
      'http://localhost:3000/dashboard',
      'http://localhost:3000/dashboard/tools/headline-generator',
      'http://localhost:3000/dashboard/tools/image-converter',
      'http://localhost:3000/dashboard/tools/pdf-editor',
      'http://localhost:3000/dashboard/tools/video-editor'
    ];

    for (const url of urls) {
      console.log(`Navigating to ${url}...`);
      const response = await page.goto(url, { waitUntil: 'load' });
      console.log(`Status: ${response.status()}`);
      // Wait a bit for client hydration
      await new Promise(r => setTimeout(r, 2000));
    }

    await browser.close();
    console.log("Done checking pages");
  } catch (err) {
    console.error("Puppeteer run failed:", err);
  }
})();
