import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright-core';
import { output } from '../scripts/output.js';
import { ADVENTURE } from '../src/game/features.js';

const url = pathToFileURL(output + '/play/index.html').href;
const browser = await chromium.launch({ executablePath: process.env.CHROME });
try {
  const context = await browser.newContext({
    offline: true, reducedMotion: 'reduce', hasTouch: true, isMobile: true,
    viewport: { width: 320, height: 568 },
  });
  context.setDefaultTimeout(5000);
  const errors = [];
  context.on('weberror', (error) => errors.push(error.error().message));
  const open = async () => {
    const page = await context.newPage();
    await page.goto(url);
    await page.waitForSelector('#playGame');
    return page;
  };
  const page = await open();
  const begin = async (mode, seed) => {
    await page.tap('#playGame');
    await page.fill('#seed', seed);
    await page.tap(mode);
  };
  const take = async (index, action, on = page) => {
    await on.tap(`.card[data-index="${index}"]`);
    await on.tap(action);
    await on.waitForSelector('#pause:enabled');
  };
  const quit = async () => {
    await page.tap('#pause');
    await page.tap('#quit');
    assert.match(await page.textContent('.details'), /run is saved/);
    await page.tap('#confirm');
  };
  const board = async () => [
    await page.textContent('#life'), await page.textContent('#left'), await page.textContent('#room'),
    await page.textContent('#countLabel'), await page.textContent('#weaponText'),
    await page.locator('.slot').evaluateAll((slots) => slots.map((s) => s.querySelector('.cardname')?.textContent)),
  ];

  // Every section opens from home.
  const hidden = /\badventure\b|\bheroe?s?\b|\bwizard\b|\branger\b|\bshrines?\b/i;
  assert(await page.isHidden('#continue'));
  for (const [button, title] of [
    ['#playGame', ADVENTURE ? 'Choose Your Adventure' : 'Play Game'], ['#daily', 'Daily Dungeon'], ['#trophies', 'Achievements'],
    ['#stats', 'Statistics'], ['#learn', 'How to Play'], ['#settings', 'Settings'],
  ]) {
    await page.tap(button);
    assert(await page.locator('.window').evaluate((el) => el.scrollWidth <= el.clientWidth), title + ' is too wide');
    assert.match(await page.textContent('#panelTitle'), new RegExp(title));
    if (!ADVENTURE) assert.doesNotMatch(await page.innerText('body'), hidden, title + ' mentions Adventure');
    await page.tap('#close');
  }

  // An untouched run can be continued, and replaced without a question.
  await begin('#start', 'OTHER');
  await page.reload();
  assert.match(await page.textContent('#continue'), /Classic · Room 1 · 20 HP/);
  await begin('#start', 'BATTLE');
  await take(0, '#take');
  await take(3, '#armed');
  const classic = await board();
  await quit();
  assert.match(await page.textContent('#continue'), /Classic · Room 1 · 16 HP/);
  await page.tap('#continue');
  assert.deepEqual(await board(), classic);
  await page.reload();
  await page.tap('#continue');
  assert.deepEqual(await board(), classic);
  await quit();

  // A new run asks before replacing progress, including from Adventure.
  await begin('#practice', 'PLAY');
  assert.match(await page.textContent('.details'), /saved Classic run in room 1/);
  await page.tap('#back');
  if (ADVENTURE) {
    await page.tap('#playGame');
    await page.tap('#adventure');
    await page.tap('#playHero');
    await page.tap('#back');
  }
  await page.tap('#continue');
  assert.deepEqual(await board(), classic);

  // A second tab plays on, so the first may not overwrite it.
  const other = await open();
  await other.tap('#continue');
  await take(2, '#take', other);
  await page.bringToFront();
  await page.tap('.card[data-index="2"]');
  await page.tap('#take');
  await page.waitForSelector('#home:not([hidden])');
  assert.match(await page.textContent('#notice'), /another tab/);
  assert.match(await page.textContent('#continue'), /Room 2 · 20 HP/);
  await other.close();

  // Practice keeps its undo history after a reload.
  await begin('#practice', 'PLAY');
  await page.tap('#confirm');
  const fresh = await board();
  await take(0, '#bare');
  await take(2, '#take');
  await page.tap('#undo');
  const practice = await board();
  await page.reload();
  assert.match(await page.textContent('#continue'), /Practice/);
  await page.tap('#continue');
  assert.deepEqual(await board(), practice);
  await page.tap('#undo');
  assert.deepEqual(await board(), fresh);
  assert(await page.isDisabled('#undo'));

  // A finished run leaves nothing to continue, unless Practice undoes the ending.
  await quit();
  await begin('#practice', 'TEST');
  await take(3, '#bare');
  await page.tap('.card[data-index="2"]');
  await page.tap('#bare');
  await page.waitForSelector('.summary.lost');
  assert.equal(await page.evaluate(() => localStorage.getItem('scoundrel.run')), null);
  await page.tap('#undoResult');
  await page.reload();
  assert.match(await page.textContent('#continue'), /Practice · Room 1 · 8 HP/);
  await page.tap('#continue');
  await page.tap('.card[data-index="2"]');
  await page.tap('#bare');
  await page.tap('#return');
  assert(await page.isHidden('#continue'));

  // While Adventure is hidden, its links open the menu and its saved run waits untouched.
  if (!ADVENTURE) {
    const run = JSON.stringify({ id: 'x', seed: '901', practice: false, hero: 'wizard', moves: [], cards: '' });
    await page.evaluate((value) => localStorage.setItem('scoundrel.run', value), run);
    await page.goto(url + '?hero=wizard');
    await page.waitForSelector('main:not([inert]) #playGame');
    assert(await page.isHidden('#panel'));
    assert(await page.isHidden('#continue'));
    assert.equal(await page.evaluate(() => localStorage.getItem('scoundrel.run')), run);
    await page.evaluate(() => localStorage.removeItem('scoundrel.run'));
    await page.goto(url);
  }

  // Sound stays off after a reload.
  await page.tap('#settings');
  assert(await page.isVisible('#setFull'));
  assert.equal(await page.textContent('#setSound b'), 'On');
  await page.tap('#setSound');
  assert.equal(await page.textContent('#setSound b'), 'Off');
  await page.reload();
  assert.equal(await page.getAttribute('#audio', 'aria-label'), 'Enable sounds');
  await page.tap('#settings');
  assert.equal(await page.textContent('#setSound b'), 'Off');
  await page.tap('#settingsDone');

  // The fullest menu fits without overlapping controls.
  await begin('#start', 'BATTLE');
  await quit();
  for (const [width, height] of [[320, 568], [390, 844], [568, 320], [844, 390], [768, 1024], [1024, 768], [1600, 900]]) {
    await page.setViewportSize({ width, height });
    const boxes = await page.locator('#home button:visible, nav button:visible, #credit').evaluateAll((els) =>
      els.map((el) => ({ id: el.id, ...el.getBoundingClientRect().toJSON() })));
    assert.equal(boxes.length, 10);
    // Only the very tip of the logo's sword may meet the menu.
    const logo = await page.locator('#logo').boundingBox();
    const menu = await page.locator('#continue').boundingBox();
    assert(menu.x >= logo.x + logo.width || menu.y >= logo.y + logo.height * 0.95, `Logo is covered at ${width} x ${height}`);
    for (const [i, a] of boxes.entries()) {
      const at = `${a.id} at ${width} x ${height}`;
      assert(a.left >= 0 && a.top >= 0 && a.right <= width && a.bottom <= height, at + ' is cut off');
      if (a.id !== 'credit') assert(a.width >= 44 && a.height >= 44, at + ' is too small');
      for (const b of boxes.slice(i + 1))
        assert(a.right <= b.left || b.right <= a.left || a.bottom <= b.top || b.bottom <= a.top, `${at} overlaps ${b.id}`);
    }
  }
  // Android owns fullscreen and passes unhandled Back actions to the system.
  await page.setViewportSize({ width: 390, height: 844 });
  await page.addInitScript(() => { window.Capacitor = { getPlatform: () => 'android' }; });
  await page.reload();
  await page.waitForSelector('#playGame');
  const back = () => page.evaluate(() => window.dispatchEvent(new Event('androidback', { cancelable: true })));
  assert.equal(await back(), true);
  assert.equal(await page.locator('#expand').count(), 0);
  await page.keyboard.press('f');
  await page.tap('#settings');
  assert.equal(await page.locator('#setFull').count(), 0);
  await page.tap('#setSound');
  assert.equal(await page.textContent('#setSound b'), 'On');
  assert.equal(await back(), false);
  assert(await page.isHidden('#panel'));
  await page.tap('#learn');
  await page.getByRole('button', { name: 'Controls' }).tap();
  assert.doesNotMatch(await page.textContent('.page'), /full screen/i);
  await back();
  await page.tap('#continue');
  await page.waitForSelector('#pause:enabled');
  const saved = () => page.evaluate(() => localStorage.getItem('scoundrel.run'));
  const before = await saved();
  await page.tap('.card[data-index="3"]');
  await page.waitForSelector('#cancelFight');
  assert.equal(await back(), false);
  assert(await page.isHidden('#panel'));
  assert.equal(await back(), false);
  await page.tap('#restart');
  await page.waitForSelector('#confirm');
  await back();
  assert(await page.isHidden('#panel'));
  assert.equal(await saved(), before);
  await page.keyboard.press('Escape');
  await page.waitForSelector('#resume');
  await page.keyboard.press('Escape');
  await page.waitForSelector('#panel', { state: 'hidden' });
  assert.deepEqual(errors, []);
  console.log('Menu browser checks passed');
} finally {
  await browser.close();
}
