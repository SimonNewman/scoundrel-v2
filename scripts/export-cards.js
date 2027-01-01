// Run after building with ADVENTURE=on, which the hero portraits and Shrine need. Capture the real faces and hero portraits without
// shipping the game or full-resolution artwork on the landing page.
import { writeFile } from 'node:fs/promises';
import { chromium } from 'playwright-core';
import { output } from './output.js';

const browser = await chromium.launch({ executablePath: process.env.CHROME });
try {
  const page = await browser.newPage({
    viewport: { width: 1600, height: 900 },
    deviceScaleFactor: 2, reducedMotion: 'reduce', offline: true,
  });
  const url = 'https://scoundrel.test/play/';
  await page.route(url, (route) => route.fulfill({ path: output + '/play/index.html', contentType: 'text/html' }));
  const session = await page.context().newCDPSession(page);
  await session.send('Emulation.setDefaultBackgroundColorOverride', { color: { r: 0, g: 0, b: 0, a: 0 } });

  async function capture(...names) {
    await page.waitForSelector('#pause:enabled');
    await page.evaluate(() => document.fonts.ready);
    // Isolate each button on transparency. Leave its real art canvas, title,
    // frame and banner intact. The landing page supplies lighting and shadows.
    await page.addStyleTag({ content: `
      html, body { background: transparent !important; }
      body > :not(.card) { display: none !important; }
      body > .card {
        position: absolute; left: 4px; top: 5px; width: 244px; height: 348px;
        filter: none; animation: none;
      }
      .shade { display: none !important; }
    ` });
    for (const name of names) {
      const card = page.locator('#hand .card').filter({ hasText: name }).first();
      await card.evaluate((el) => document.body.append(el));
      const { data } = await session.send('Page.captureScreenshot', {
        format: 'webp', quality: 97, clip: { x: 0, y: 0, width: 252, height: 361, scale: 2 },
      });
      const slug = name.toLowerCase().replace(' ', '-');
      await writeFile(`src/landing/cards/${slug}.webp`, Buffer.from(data, 'base64'));
      await page.locator('body > .card').evaluate((el) => el.remove());
    }
  }

  await page.goto(url);
  await page.click('#playGame');
  await page.fill('#seed', 'ACES');
  await page.click('#start');
  await capture('Frostfang', 'Remedy', 'Elder Root', 'Red Dragon');

  await page.goto(url);
  await page.click('#playGame');
  await page.fill('#seed', '901');
  await page.click('#adventure');
  for (const name of ['Scoundrel', 'Wizard', 'Ranger']) {
    await page.getByRole('button', { name, exact: true }).click();
    const image = await page.locator('.hero-card canvas').evaluate((canvas) => canvas.toDataURL('image/webp', .98));
    await writeFile(`src/landing/portraits/${name.toLowerCase()}.webp`, Buffer.from(image.split(',')[1], 'base64'));
  }
  await page.click('#playHero');
  await capture('Shrine');
} finally {
  await browser.close();
}
