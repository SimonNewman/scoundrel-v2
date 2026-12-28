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
  const enter = page.getByRole('link', { name: 'Enter the Dungeon' });
  const discover = page.getByRole('link', { name: 'Discover the Dungeon' });
  const deckVisible = () => page.waitForFunction(() =>
    Math.abs(document.querySelector('#deck').getBoundingClientRect().top) <= 1 &&
    [...document.querySelectorAll('figcaption')].every((el) => getComputedStyle(el).opacity === '1'));
  await page.goto(home);
  await page.evaluate(() => document.fonts.ready);
  await page.keyboard.press('Tab');
  assert(await play.evaluate((el) => el === document.activeElement));
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  await deckVisible();
  await page.keyboard.press('Tab');
  assert(await enter.evaluate((el) => el === document.activeElement));
  await page.setViewportSize({ width: 390, height: 844 });
  await deckVisible();
  await page.setViewportSize({ width: 844, height: 390 });
  await deckVisible();
  await page.keyboard.press('Home');
  await page.waitForFunction(() => scrollY === 0);
  assert.equal(await page.locator('h1').evaluate((el) => getComputedStyle(el).opacity), '1');

  for (const [width, height] of [[320, 568], [390, 844], [568, 320], [844, 390], [768, 1024], [1440, 900]]) {
    await page.setViewportSize({ width, height });
    await page.waitForFunction(() => document.querySelector('.valley img').naturalWidth);
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    // Progress 1 is arrival in the hall. Progress 2 is the completed deal.
    for (const progress of [0, .5, 1, 1.5, 2, 1.5, 0]) {
      await page.evaluate((progress) => {
        const gallery = document.querySelector('.gallery');
        const top = Math.min(progress, 1) * gallery.offsetTop
          + Math.max(0, progress - 1) * (gallery.offsetHeight - innerHeight);
        scrollTo({ top, behavior: 'instant' });
      }, progress);
      await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
      const action = progress > 1 ? enter : play;
      const box = await action.boundingBox();
      assert(box.y >= 0 && box.y + box.height <= height, 'Play stays on screen during travel');
      await action.click({ trial: true });
      if (progress === 1.5) {
        const captions = await page.locator('figcaption').evaluateAll((items) => items.map((el) => +getComputedStyle(el).opacity));
        assert(captions[0] > 0 && captions[2] === 0, 'the monster appears before the potion');
      }
      if (progress === 2) {
        await deckVisible();
        const faces = page.locator('.hand img');
        assert.equal(await faces.count(), 3);
        assert(await faces.evaluateAll((images) => images.every((el) => el.naturalWidth > 0)));
        for (const item of await page.locator('.hand img, figcaption').all()) {
          const rect = await item.boundingBox();
          assert(rect.x >= 0 && rect.x + rect.width <= width && rect.y >= 0 && rect.y + rect.height < box.y,
            `card or caption clipped at ${width} × ${height}`);
        }
      }
    }
  }
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.waitForFunction(() => !document.querySelector('.journey').classList.contains('travel'));
  await discover.click();
  await deckVisible();
  assert(await page.evaluate(() => scrollY === innerHeight), 'reduced motion skips the pinned scenes');
  assert(!requests.some((url) => /\/play\/|\.mp3|\/(bosses|weapons|potions)-/.test(url)), 'game media loaded early');

  await enter.click();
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
