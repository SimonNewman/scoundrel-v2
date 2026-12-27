import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright-core';

const browser = await chromium.launch({ executablePath: process.env.CHROME });
try {
  const page = await browser.newPage({ offline: true, reducedMotion: 'reduce' });
  page.setDefaultTimeout(5000);
  const errors = [];
  page.on('pageerror', (error) => {
    console.error(error);
    errors.push(error.message);
  });
  page.on('request', (request) => {
    if (request.url() !== url && !request.url().startsWith('data:')) errors.push(request.url());
  });
  const url = pathToFileURL('dist/index.html').href;
  await page.addInitScript(() => {
    const play = HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play = function () {
      if (this.title) window.track = this.title;
      return play.call(this);
    };
    Object.defineProperty(navigator, 'clipboard', {
      value: {
        writeText: async (text) => {
          window.copiedSeed = text;
        },
      },
    });
  });
  await page.goto(url);
  const click = (selector) => page.locator(selector).click();
  const press = (key) => page.keyboard.press(key);
  const start = async (seed) => {
    await page.fill('#seed', seed);
    await click('#start');
    await page.waitForSelector('#play');
  };
  const track = () => page.evaluate(() => window.track);
  const names = () => page.locator('.cardname').allTextContents();
  const ready = () => page.waitForSelector('#pause:enabled');
  async function checkBackground(name) {
    const image = page.locator('#world img').last();
    const data = readFileSync(`src/assets/images/${name}.webp`, 'base64');
    assert((await image.getAttribute('src')) === 'data:image/webp;base64,' + data, name);
    const size = await image.evaluate(async (img) => {
      await img.decode();
      return [img.naturalWidth, img.naturalHeight];
    });
    assert.deepEqual(size, [1920, 1080], name);
    const bounds = await image.boundingBox();
    assert(Math.abs(bounds.width / bounds.height - 16 / 9) < 0.01, name + ' squashed');
    const { width, height } = page.viewportSize();
    const centre = name === 'intro' ? 0.518 : 0.5;
    assert(Math.abs(bounds.x + bounds.width * centre - width / 2) < 1, name);
    assert(Math.abs(bounds.y + bounds.height / 2 - height / 2) < 1, name);
  }
  await checkBackground('intro');
  assert.equal(await track(), 'Goodhaven');
  for (const [index, seed] of ['2', '5', '10', '1', '8'].entries()) {
    await start(seed);
    assert.equal(await track(), 'The_Undercroft');
    await checkBackground(`room-${index + 1}`);
    await click('#pause');
    await click('#quit');
    await click('#confirm');
    assert.equal(await track(), 'Goodhaven');
  }
  await click('#learn');
  await click('.tab:last-child');
  await click('#guideClose');
  await start('TEST');
  assert.deepEqual(await names(), ['Herb Vial', 'Dire Wolf', 'War Troll', 'Hydra']);
  await click('#pause');
  await click('#menuSeed');
  assert.equal(await page.evaluate(() => window.copiedSeed), 'TEST');
  await page.evaluate(() => {
    navigator.clipboard.writeText = async () => {
      throw new Error('Denied');
    };
  });
  await click('#menuSeed');
  assert.equal(await page.inputValue('#manualSeed'), 'TEST');
  await click('#copiedDone');
  await press('a');
  await ready();
  assert.deepEqual(await names(), ['Skeleton', 'Cave Bat', 'Doom Lord', 'Mimic']);
  assert(await page.isDisabled('#avoid'));
  await press('a');
  assert.match(await page.textContent('#hint'), /cannot avoid two rooms in a row/);
  await press('Escape');
  await click('#rules');
  await click('#guideClose');
  await click('#restartSeed');
  await click('#confirm');
  await press('4');
  await ready();
  assert.equal(await page.textContent('#life'), '8 / 20');
  await press('3');
  assert.equal(await page.textContent('#bare .dead'), '-8 HP · Lethal');
  await click('#bare');
  await page.waitForSelector('.summary.lost');
  await click('#replay');
  assert.equal(await page.$('#runSeed'), null);
  await click('#pause');
  assert.equal(await page.textContent('#menuSeed b'), 'TEST');
  await click('#quit');
  await click('#confirm');
  await start('223');
  await press('1');
  await ready();
  await page.hover('#actions');
  assert.match(await page.textContent('#hint'), /before taking a card/);
  await press('2');
  await ready();
  const target = '.card[data-index="2"]';
  await page.focus(target);
  assert.match(await page.textContent('#hint'), /8 health \(lethal\).*8 health \(lethal\)/);
  await press('3');
  assert.deepEqual(await page.locator('.choose .dead').allTextContents(), [
    '-8 HP · Lethal', '-8 HP · Lethal',
  ]);
  await click('#cancelFight');
  await press('4');
  assert.equal(await page.textContent('#armed span'), '-3 HP');
  assert.equal(await page.textContent('#bare span'), '-6 HP');
  await click('#armed');
  await ready();
  assert.equal(await page.textContent('#life'), '5 / 20');
  assert.match(await page.textContent('#weaponText'), /Targets 6 or less/);
  await page.focus(target);
  assert.match(await page.textContent('#hint'), /targets 6 or less.*5 health \(lethal\)/);
  await press('3');
  assert(await page.isDisabled('#armed'));
  assert.equal(await page.textContent('#armed small'), 'Targets 6 or less');
  await click('#bare');
  await page.waitForSelector('.summary.lost');
  await click('#return');
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await start('BATTLE');
  await click('.card[data-index="0"]');
  await ready();
  await press('4');
  await click('#armed');
  await ready();
  assert.equal(await page.textContent('#life'), '16 / 20');
  await press('3');
  await ready();
  assert.equal(await page.textContent('#room'), 'Room 2 / 15');
  assert.equal(await page.textContent('#life'), '20 / 20');
  await press('m');
  assert.equal(await page.getAttribute('#audio', 'aria-label'), 'Enable sounds');
  await press('f');
  await page.waitForSelector('#expand[aria-label="Exit full screen"], #notice:not(:empty)');
  if (await page.evaluate(() => !!document.fullscreenElement)) {
    await press('f');
    await page.waitForSelector('#expand[aria-label="Full screen"]');
  } else {
    assert.match(await page.textContent('#notice'), /unavailable/);
  }
  assert.deepEqual(errors, []);
  console.log('Offline browser checks passed');
} finally {
  await browser.close();
}
