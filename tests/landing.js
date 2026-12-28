import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';
import { preview } from 'vite';

// Serve the production build under the same prefix as GitHub Pages.
const server = await preview({
  base: '/scoundrel-v2/',
  preview: { host: '127.0.0.1', port: 0 },
});
const home = server.resolvedUrls.local[0];
const browser = await chromium.launch({ executablePath: process.env.CHROME });
try {
  const page = await browser.newPage();
  const errors = [], requests = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('response', (response) => {
    if (response.status() >= 400) errors.push(response.url());
    requests.push(response.url());
  });
  const play = page.getByRole('link', { name: 'Play for Free' });
  await page.goto(home);
  await page.evaluate(() => document.fonts.ready);
  await page.keyboard.press('Tab');
  assert(await play.evaluate((el) => el === document.activeElement));
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  await page.waitForFunction(() => document.querySelector('#threshold').getBoundingClientRect().top <= 1);
  await page.getByRole('link', { name: 'Back to the Entrance' }).click();
  await page.waitForFunction(() => scrollY === 0);
  assert.equal(await page.locator('h1').evaluate((el) => getComputedStyle(el).opacity), '1');

  for (const [width, height] of [[320, 568], [390, 844], [844, 390], [768, 1024], [1440, 900]]) {
    await page.setViewportSize({ width, height });
    await page.waitForFunction(() => document.querySelector('.valley img').naturalWidth);
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    for (const fraction of [0, .5, 1, 0]) {
      await page.evaluate((fraction) => {
        const distance = document.querySelector('.entrance').offsetHeight - innerHeight;
        scrollTo({ top: distance * fraction, behavior: 'instant' });
      }, fraction);
      await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
      const box = await play.boundingBox();
      assert(box.y >= 0 && box.y + box.height <= height, 'Play stays on screen during travel');
      await play.click({ trial: true });
    }
  }
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.locator('.discover').waitFor({ state: 'hidden' });
  assert(await page.evaluate(() => document.querySelector('.entrance').offsetHeight === innerHeight));
  assert(!requests.some((url) => url.includes('/play/') || url.includes('.mp3')), 'game loaded early');

  await play.click();
  await page.waitForSelector('main:not([inert]) #playGame');
  assert.equal(page.url(), home + 'play/');
  await page.click('#playGame');
  await page.fill('#seed', 'ACES');
  await page.click('#start');
  await page.waitForSelector('#pause:enabled');
  await page.goto(home);
  await play.click();
  await page.waitForSelector('main:not([inert]) #continue');
  assert.match(await page.textContent('#continue'), /Classic · Room 1 · 20 HP/);
  assert.deepEqual(errors, []);
  console.log('Landing, scroll, Play and saved game checks passed');
} finally {
  await browser.close();
  await server.close();
}
