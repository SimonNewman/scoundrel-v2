import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright-core';
import * as Rules from '../src/game/rules.js';
import { dailySeed } from '../src/game/daily.js';

const DATE = '2027-01-15';
const url = pathToFileURL('dist/play/index.html').href;
const browser = await chromium.launch({ executablePath: process.env.CHROME });
try {
  const context = await browser.newContext({
    offline: true, reducedMotion: 'reduce', hasTouch: true, isMobile: true,
    viewport: { width: 320, height: 568 },
  });
  context.setDefaultTimeout(5000);
  const errors = [];
  context.on('weberror', (error) => errors.push(error.error().message));
  await context.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: async (text) => { window.copied = text; } },
    });
  });
  const open = async () => {
    const page = await context.newPage();
    await page.clock.setFixedTime(new Date(DATE + 'T12:00:00'));
    await page.goto(url);
    await page.waitForSelector('#daily');
    return page;
  };
  const saved = (page) => page.evaluate(() => localStorage.getItem('scoundrel.daily'));
  const stats = (page) => page.evaluate(() => localStorage.getItem('scoundrel.classic.stats'));
  // Mirrors the page so the test can choose legal moves until the run is lost.
  const model = Rules.start(dailySeed(DATE));
  const next = async (page) => {
    const monster = model.hand.findIndex((c) => c?.type === 'monster');
    const index = monster < 0 ? model.hand.findIndex(Boolean) : monster;
    await page.tap(`.card[data-index="${index}"]`);
    await page.tap(monster < 0 ? '#take' : '#bare');
    Rules.play(model, index);
    await page.waitForSelector(model.done ? '.summary' : '#pause:enabled');
  };

  const page = await open();
  await page.tap('#daily');
  await page.tap('#playDaily');
  await next(page);
  assert.equal(await page.textContent('#life'), `${model.hp} / 20`);
  await page.tap('#pause');
  assert.equal(await page.locator('#menuSeed, #restart, #restartSeed').count(), 0);
  await page.tap('#resume');

  const other = await open();
  await other.tap('#daily');
  assert.equal(await other.textContent('#playDaily'), 'Resume');
  await other.tap('#playDaily');
  assert.equal(await other.textContent('#life'), `${model.hp} / 20`);
  assert.equal(await other.textContent('#left'), '43');
  // Chromium does not deliver taps to a background tab after a reload.
  await page.bringToFront();
  await page.reload();
  await page.tap('#daily');
  await page.tap('#playDaily');
  assert.equal(await page.textContent('#left'), '43');
  while (!model.done) await next(page);
  assert.match(await page.textContent('.summary h2'), new RegExp(`Score.*${model.score}`));

  const result = await saved(page);
  const record = await stats(page);
  assert.equal(JSON.parse(result)[DATE].score, model.score);
  assert.equal(JSON.parse(record).runs, 1);
  await other.locator('.card').first().tap();
  if (await other.locator('#bare, #take').count()) await other.locator('#bare, #take').first().tap();
  await other.waitForSelector('#home:not([hidden])');
  assert.match(await other.textContent('#notice'), /another tab/);
  assert.equal(await saved(other), result);

  await page.tap('#again');
  await page.tap('#shareDaily');
  await page.waitForFunction(() => window.copied);
  assert.match(await page.evaluate(() => window.copied), new RegExp(`Daily Dungeon #20\\n[^]*Score: ${model.score}\\nWin streak: 0\\n\\n[🟩🟧🟥\\n]+$`, 'u'));
  assert.equal(await page.textContent('.calendar [aria-current] small'), String(model.score));
  await page.tap('#practiceDaily');
  assert.equal(await page.textContent('#countLabel'), 'left · Practice');
  const cards = await page.locator('.cardname').allTextContents();
  assert.deepEqual(cards, Rules.start(dailySeed(DATE)).hand.map((c) => c.name));
  await page.tap('.card[data-index="0"]');
  await page.locator('#bare, #take').first().tap();
  await page.waitForSelector('#pause:enabled');
  assert.equal(await saved(page), result);
  assert.equal(await stats(page), record);
  await page.reload();
  await page.tap('#daily');
  assert.equal(await page.locator('#playDaily').count(), 0);

  await page.clock.setFixedTime(new Date('2027-02-01T00:01:00'));
  await page.reload();
  await page.tap('#daily');
  assert.equal(await page.textContent('#playDaily'), 'Play');
  await page.tap('#prevMonth');
  assert.equal(await page.textContent('#monthName'), 'January 2027');
  assert.equal(await page.textContent('.calendar .lost small'), String(model.score));
  assert.deepEqual(errors, []);
  console.log('Daily browser checks passed');
} finally {
  await browser.close();
}
