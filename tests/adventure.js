import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright-core';
import * as Rules from '../src/game/rules.js';
import { heroes } from '../src/game/heroes.js';

const browser = await chromium.launch({ executablePath: process.env.CHROME });
try {
  const page = await browser.newPage({
    offline: true, reducedMotion: 'reduce', hasTouch: true, isMobile: true,
    viewport: { width: 320, height: 568 },
  });
  page.setDefaultTimeout(5000);
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto(pathToFileURL('dist/index.html').href);

  // Finds a seed that opens with a Merchant, then mirrors the page until the run ends.
  let seed = 0;
  while (Rules.start(String(seed), undefined, heroes[0]).hand[0].type !== 'merchant') seed++;
  const model = Rules.start(String(seed), undefined, heroes[0]);
  await page.tap('#playGame');
  await page.fill('#seed', String(seed));
  await page.tap('#adventure');
  assert.deepEqual(await page.locator('.tab').allTextContents(), ['Scoundrel', 'Wizard', 'Ranger', 'Knight']);
  const portraits = new Set();
  for (const [i, ability] of [[1, 'Fireball'], [2, 'Scout'], [3, 'Fortify']]) {
    await page.locator('.tab').nth(i).tap();
    assert.match(await page.textContent('.page'), new RegExp(ability));
    assert.match(await page.textContent('.page'), /provisional/);
    assert(await page.isDisabled('#playHero'));
    portraits.add(await page.locator('.hero-card canvas').evaluate((c) => c.toDataURL()));
  }
  assert.equal(portraits.size, 3);
  await page.locator('.tab').first().tap();
  await page.tap('#playHero');
  assert.equal(await page.textContent('#life'), '20 / 20');
  assert.equal(await page.textContent('#room'), 'Room 1 / 16');
  assert.equal(await page.textContent('#left'), '46');
  assert.match(await page.textContent('#weaponText'), /Bare Hands/);
  await page.tap('.card[data-index="0"]');
  assert.equal(await page.textContent('#take'), 'Pass By');
  await page.tap('#take');
  Rules.play(model, 0);
  await page.waitForSelector('#pause:enabled');
  assert.equal(await page.textContent('#left'), '45');
  assert.equal(await page.textContent('#life'), '20 / 20');
  while (!model.done) {
    const monster = model.hand.findIndex((c) => c?.type === 'monster');
    const index = monster < 0 ? model.hand.findIndex(Boolean) : monster;
    await page.tap(`.card[data-index="${index}"]`);
    await page.tap(monster < 0 ? '#take' : '#bare');
    Rules.play(model, index);
    await page.waitForSelector(model.done ? '.summary' : '#pause:enabled');
  }
  assert.match(await page.textContent('.summary'), new RegExp(`Room ${model.room} / 16`));
  assert.equal(await page.locator('#unlocked').count(), 0);
  assert.deepEqual(await page.evaluate(() => Object.keys(localStorage)), []);
  await page.tap('#replay');
  assert.equal(await page.textContent('#left'), '46');
  await page.tap('#pause');
  await page.tap('#quit');
  await page.tap('#confirm');
  await page.tap('#playGame');
  await page.fill('#seed', 'TEST');
  await page.tap('#start');
  assert.equal(await page.textContent('#left'), '44');
  assert.equal(await page.textContent('#room'), 'Room 1 / 15');
  assert.deepEqual(errors, []);
  console.log('Adventure browser checks passed');
} finally {
  await browser.close();
}
