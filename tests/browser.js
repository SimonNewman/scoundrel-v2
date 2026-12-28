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
  const url = pathToFileURL('dist/play/index.html').href;
  await page.addInitScript(() => {
    // Record progress even if a cached file finishes before page.goto resolves.
    window.startup = [];
    const watcher = new MutationObserver(() => {
      const bar = document.getElementById('load-bar');
      if (!bar) return;
      window.loadingLogo ??= document.querySelector('#load-brand #logo');
      window.startup.push(bar.value);
      if (bar.value === 100) watcher.disconnect();
    });
    watcher.observe(document, { subtree: true, attributes: true, attributeFilter: ['value'] });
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
  await page.waitForSelector('main:not([inert]) #playGame');
  const progress = await page.evaluate(() => window.startup);
  assert(progress.some((value) => value > 0 && value < 90), 'progress during media loading');
  assert(progress.every((value, i) => !i || value >= progress[i - 1]), 'progress never goes backwards');
  assert.equal(progress.at(-1), 100);
  assert.equal(await page.locator('#loading').count(), 0);
  assert(await page.evaluate(() => window.loadingLogo?.naturalWidth > 0 &&
    window.loadingLogo === document.querySelector('#home #logo')), 'the menu keeps the loading logo');
  const click = (selector) => page.locator(selector).click();
  const press = (key) => page.keyboard.press(key);
  const start = async (seed) => {
    await click('#playGame');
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
    const { width, height } = page.viewportSize();
    const portrait = name.endsWith('-portrait');
    const ratio = portrait ? 0.5 : 16 / 9;
    // A picture can still show its previous source for a frame after rotation.
    await page.waitForFunction((aspect) => {
      const img = [...document.querySelectorAll('#world img')].at(-1);
      return img?.complete && img.naturalWidth / img.naturalHeight === aspect;
    }, ratio);
    assert((await image.evaluate((img) => img.currentSrc)) === 'data:image/webp;base64,' + data, name);
    if (!portrait) assert.equal(await image.evaluate((img) => img.naturalWidth), 1920);
    const bounds = await image.boundingBox();
    assert(Math.abs(bounds.width / bounds.height - ratio) < 0.01, name + ' squashed');
    assert(bounds.width >= width - 1 && bounds.height >= height - 1, name + ' exposed edges');
    if (portrait) assert(width / bounds.width > 0.9, name + ' cropped too much');
    const centre = name === 'intro' ? 0.518 : 0.5;
    assert(Math.abs(bounds.x + bounds.width * centre - width / 2) < 1, name);
    assert(Math.abs(bounds.y + bounds.height / 2 - height / 2) < 1, name);
  }
  async function checkAmbience() {
    const layer = page.locator('#ambience');
    const frame = () => layer.evaluate((canvas) => canvas.toDataURL());
    const blank = await frame();
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.waitForFunction(() => {
      const canvas = document.getElementById('ambience');
      return !canvas.hidden && canvas.getContext('2d').getImageData(0, 0, canvas.width, canvas.height).data.some(Boolean);
    });
    const first = await frame();
    await page.waitForTimeout(350);
    assert.notEqual(await frame(), first, 'ambient sprites should move');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.waitForSelector('body.still');
    assert.equal(await frame(), blank, 'reduced motion should clear ambient sprites');
  }
  const desktop = page.viewportSize();
  const portraitPhone = { width: 390, height: 844 };
  await page.setViewportSize(portraitPhone);
  await checkBackground('intro-portrait');
  await checkAmbience();
  await page.setViewportSize(desktop);
  await checkBackground('intro');
  assert.equal(await track(), 'Goodhaven');
  for (const [index, seed] of ['2', '5', '10', '1', '8'].entries()) {
    await start(seed);
    assert.equal(await track(), 'The_Undercroft');
    await checkBackground(`room-${index + 1}`);
    for (const viewport of [portraitPhone, { width: 768, height: 1024 }]) {
      await page.setViewportSize(viewport);
      await checkBackground(`room-${index + 1}-portrait`);
    }
    await page.setViewportSize(desktop);
    await checkBackground(`room-${index + 1}`);
    await click('#pause');
    await click('#quit');
    await click('#confirm');
    assert.equal(await track(), 'Goodhaven');
  }
  await click('#learn');
  await page.focus('#tutorial');
  await press('Enter');
  await press('Tab');
  await press('Enter');
  assert.match(await page.textContent('#instruction'), /Husk/);
  await click('#lessonBack');
  await click('.tab:last-child');
  await click('#guideClose');
  await click('#playGame');
  await page.fill('#seed', 'TEST');
  await click('#practice');
  assert(await page.isDisabled('#undo'));
  await press('4');
  await ready();
  await press('3');
  await click('#bare');
  await page.waitForSelector('.summary.lost');
  await page.setViewportSize(portraitPhone);
  await checkBackground('defeat-portrait');
  await checkAmbience();
  await page.setViewportSize(desktop);
  assert.equal(await page.textContent('.summary h2'), 'Practice');
  await click('#undoResult');
  assert.equal(await page.textContent('#life'), '8 / 20');
  assert.equal(await page.locator('.slot.empty').count(), 1);
  await press('u');
  assert.equal(await page.textContent('#life'), '20 / 20');
  assert(await page.isDisabled('#undo'));
  await click('#pause');
  await click('#quit');
  await click('#confirm');
  const tally = () => page.locator('.tally dd').allTextContents();
  await click('#stats');
  assert.deepEqual(await tally(), ['0', '0', '–', '–', '0']);
  await click('#statsDone');
  await click('#trophies');
  assert.equal(await page.locator('.trophies .locked').count(), 9);
  await click('#trophiesDone');
  await start('TEST');
  assert(await page.isHidden('#undo'));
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
  assert.deepEqual(await tally(), ['0', '-187']);
  assert.equal(await page.textContent('#unlocked'), '1 new achievement');
  await click('#unlocked');
  assert.equal(await page.textContent('.trophies .new h3'), 'First Blood');
  await click('#trophiesDone');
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
  // A parked mouse would replace the card's hint when Avoid Room unlocks.
  await page.mouse.move(0, 0);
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
  assert.equal(await page.locator('#unlocked').count(), 0);
  await click('#return');
  await page.reload();
  await click('#trophies');
  assert.deepEqual(await page.locator('.trophies .unlocked h3').allTextContents(), ['First Blood']);
  await click('#trophiesDone');
  await click('#stats');
  assert.equal((await tally())[0], '2');
  assert.equal((await tally())[1], '0 (0%)');
  await click('#statsDone');
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await start('BATTLE');
  // Drifting cards never count as stable, so wait for the deal and skip that check.
  const dealt = (page) => page.locator('#hand').evaluate((hand) =>
    Promise.all([...hand.children].flatMap((slot) => slot.getAnimations()).map((a) => a.finished)));
  await dealt(page);
  await page.click('.card[data-index="0"]', { force: true });
  await ready();
  await press('4');
  await click('#armed');
  await ready();
  assert.equal(await page.textContent('#life'), '16 / 20');
  await press('3');
  // Both rooms should move forward while the controls stay outside the camera.
  const scales = await page.locator('#world > .dungeon').evaluateAll((pictures) =>
    pictures.map((picture) => picture.getAnimations().flatMap((a) =>
      a.effect.getKeyframes().map((frame) => Number(frame.scale)))));
  assert.equal(scales.length, 2);
  const planes = await page.locator('.passage > img').evaluateAll((layers) =>
    layers.map((layer) => {
      const frame = layer.getAnimations()[0].effect.getKeyframes().at(-1);
      const matrix = new DOMMatrix(frame.transform);
      return [Math.sign(matrix.m14), Math.sign(matrix.m24)];
    }));
  assert.deepEqual(planes, [[1, 0], [-1, 0], [0, -1]]);
  for (const steps of scales) assert(steps.at(-1) > steps[0]);
  await ready();
  assert.equal(await page.textContent('#room'), 'Room 2 / 15');
  await page.waitForFunction(() => document.querySelectorAll('#world picture').length === 1);
  assert.equal(await page.locator('.passage').count(), 0);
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

  const phone = await browser.newPage({
    offline: true, hasTouch: true, isMobile: true, reducedMotion: 'reduce',
    viewport: { width: 320, height: 568 },
  });
  phone.setDefaultTimeout(5000);
  phone.on('pageerror', (error) => errors.push(error.message));
  const tap = (selector) => phone.tap(selector);
  const tapCard = async (index) => {
    await dealt(phone);
    await phone.tap(`.card[data-index="${index}"]`, { force: true });
  };
  const take = async (selector) => {
    await tap(selector);
    await phone.waitForSelector('#pause:enabled');
  };
  await phone.clock.install();
  await phone.goto(url);
  await tap('#learn');
  await tap('.tab:last-child');
  assert(await phone.locator('.page').evaluate((el) => el.scrollHeight > el.clientHeight));
  await tap('#guideClose');
  await tap('#playGame');
  await tap('#seed');
  await phone.setViewportSize({ width: 320, height: 300 });
  await phone.fill('#seed', 'PLAY');
  await tap('#start');
  await dealt(phone);
  for (const viewport of [{ width: 390, height: 844 }, { width: 320, height: 568 }]) {
    await phone.setViewportSize(viewport);
    await phone.waitForSelector('.card');
    const rects = await phone.locator('.card').evaluateAll((cards) =>
      cards.map((card) => card.getBoundingClientRect().toJSON()));
    assert.equal(rects.length, 4);
    assert(rects[0].right < rects[1].left && rects[0].bottom < rects[2].top);
    assert.equal(rects[0].left, rects[2].left);
    assert.equal(rects[1].left, rects[3].left);
    assert(await phone.locator('#play button:visible, nav button, #room, #hud, #count, #prompt').evaluateAll(
      (elements) => elements.every((el) => {
        const r = el.getBoundingClientRect();
        return r.left >= 0 && r.top >= 0 && r.right <= innerWidth && r.bottom <= innerHeight &&
          (!el.matches('button') || (r.width >= 44 && r.height >= 44));
      }),
    ));
  }
  async function playTouchRoom() {
    await tapCard(0);
    assert.match(await phone.textContent('#bare'), /-9 HP/);
    await tap('#cancelFight');
    assert.equal(await phone.textContent('#left'), '44');
    await tapCard(0);
    await take('#bare');
    await tapCard(2);
    assert.match(await phone.textContent('.supply'), /restore 5 health/);
    await take('#take');
    assert.equal(await phone.textContent('.spent'), 'Discard only');
    await tapCard(3);
    assert.equal(await phone.textContent('#take'), 'Discard');
    await tap('#cancelSupply');
    assert.equal(await phone.textContent('#left'), '42');
    await tapCard(3);
    await take('#take');
    assert.equal(await phone.textContent('#life'), '16 / 20');
    assert.equal(await phone.textContent('.card:has(.carried) .cardname'), 'Archfiend');
    await phone.emulateMedia({ reducedMotion: 'no-preference' });
    const avoid = await phone.locator('#avoid').boundingBox();
    const tapAvoid = () => phone.touchscreen.tap(avoid.x + avoid.width / 2, avoid.y + avoid.height / 2);
    await tapAvoid();
    await tapAvoid();
    await phone.waitForSelector('#pause:enabled');
    await phone.emulateMedia({ reducedMotion: 'reduce' });
    assert.equal(await phone.textContent('#left'), '41');
    assert(await phone.isDisabled('#avoid'));
    await tapAvoid();
    assert.match(await phone.textContent('#hint'), /cannot avoid two rooms in a row/);
    await tap('#pause');
    await tap('#quit');
    await tap('#confirm');
  }
  await playTouchRoom();
  await phone.setViewportSize({ width: 844, height: 390 });
  await tap('#playGame');
  await phone.fill('#seed', 'PLAY');
  await tap('#start');
  await tap('#confirm');
  await playTouchRoom();

  await tap('#playGame');
  await phone.fill('#seed', 'BATTLE');
  await phone.emulateMedia({ reducedMotion: 'no-preference' });
  await tap('#start');
  await tap('#confirm');
  await phone.waitForSelector('#pause:enabled');
  const driftState = () => phone.locator('.card').nth(1).evaluate((card) => getComputedStyle(card).animationPlayState);
  await phone.clock.fastForward(55_000);
  assert.equal(await phone.locator('body.still').count(), 0);
  assert.equal(await driftState(), 'running');
  await phone.clock.fastForward(5_100);
  await phone.waitForSelector('body.still');
  assert.equal(await driftState(), 'paused');
  await tapCard(0);
  assert.equal(await phone.locator('body.still').count(), 0);
  assert.equal(await driftState(), 'running');
  await take('#take');
  await phone.evaluate(() => {
    Object.defineProperty(document, 'hidden', { configurable: true, value: true });
    document.dispatchEvent(new Event('visibilitychange'));
  });
  assert.equal(await phone.locator('body.still').count(), 1);
  await phone.evaluate(() => {
    delete document.hidden;
    document.dispatchEvent(new Event('visibilitychange'));
  });
  assert.equal(await phone.locator('body.still').count(), 0);
  await tapCard(1);
  assert.match(await phone.textContent('.supply'), /replace Warhammer/);
  await tap('#cancelSupply');
  await tapCard(3);
  for (const [width, height] of [[844, 390], [768, 1024], [1024, 768], [390, 844]]) {
    await phone.setViewportSize({ width, height });
    assert(await phone.isVisible('#panel[open] #armed'));
    assert.equal(await phone.textContent('#armed span'), '-4 HP');
    assert.equal(await phone.textContent('#left'), '43');
    assert.equal(await phone.textContent('#life'), '20 / 20');
    assert.deepEqual(await phone.locator('.cardname').allTextContents(), [
      'Storm Axe', 'Ambrosia', 'Void Mage',
    ]);
  }
  await take('#armed');
  assert.equal(await phone.textContent('#life'), '16 / 20');
  await tap('#guide');
  await tap('#tutorial');
  const lessonCard = () => tap('.lesson-hand button:enabled');
  await lessonCard();
  await lessonCard();
  await tap('#bare');
  assert.match(await phone.textContent('#instruction'), /again/);
  await lessonCard();
  await tap('#armed');
  assert.match(await phone.textContent('.lesson strong'), /18 HP/);
  await lessonCard();
  assert.match(await phone.textContent('.lesson strong'), /Room 2 · 20 HP/);
  assert.match(await phone.textContent('.lesson-hand'), /Fire WardenHeld/);
  await tap('#lessonAvoid');
  await lessonCard();
  assert(await phone.isDisabled('#armed'));
  await tap('#cancelFight');
  await lessonCard();
  await tap('#bare');
  assert.match(await phone.textContent('#panel'), /7 HP.*unscored/);
  await tap('#repeatLesson');
  assert.match(await phone.textContent('.lesson strong'), /Room 1 · 20 HP/);
  await tap('#lessonBack');
  await tap('#guideClose');
  assert.equal(await phone.textContent('#life'), '16 / 20');
  assert.deepEqual(await phone.locator('.cardname').allTextContents(), ['Storm Axe', 'Ambrosia']);
  await tap('#pause');
  assert.equal(await phone.textContent('#menuSeed b'), 'BATTLE');
  await tap('#quit');
  await tap('#confirm');
  await tap('#playGame');
  await phone.fill('#seed', 'PLAY');
  await tap('#practice');
  await tap('#confirm');
  await take('#avoid');
  await tap('#undo');
  assert(await phone.isEnabled('#avoid'));
  assert(await phone.isDisabled('#undo'));
  await tapCard(0);
  await take('#bare');
  await tapCard(2);
  await take('#take');
  await tapCard(3);
  await take('#take');
  await tap('#undo');
  assert.equal(await phone.textContent('#room'), 'Room 1 / 15');
  assert.equal(await phone.textContent('.spent'), 'Discard only');
  await tap('#undo');
  assert.equal(await phone.locator('.spent').count(), 0);
  assert.deepEqual(errors, []);
  console.log('Offline browser checks passed');
} finally {
  await browser.close();
}
