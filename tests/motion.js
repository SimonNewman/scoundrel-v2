import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright-core';
import { sceneFrame } from './scene.js';

const browser = await chromium.launch({ executablePath: process.env.CHROME });
try {
  const errors = [];
  const open = async (options, setup) => {
    const page = await browser.newPage({ offline: true, ...options });
    if (setup) await page.addInitScript(setup);
    page.setDefaultTimeout(5000);
    page.on('pageerror', (error) => errors.push(error.message));
    await page.goto(pathToFileURL('dist/play/index.html').href);
    await page.click('#playGame');
    await page.fill('#seed', 'BATTLE');
    await page.click('#start');
    await page.locator('#hand').evaluate((hand) =>
      Promise.all([...hand.children].flatMap((slot) => slot.getAnimations()).map((a) => a.finished)));
    return page;
  };
  const drift = (page) => page.locator('.card').evaluateAll((cards) =>
    cards.map((card) => getComputedStyle(card).translate));
  const roomShade = (page, opacity) => page.waitForFunction((expected) =>
    Number(getComputedStyle(document.getElementById('veil'), '::before').opacity) === expected, opacity);
  const angles = (page) => page.locator('.card').evaluateAll((cards) =>
    cards.map((card) => [card.classList.contains('lifted'),
      parseFloat(card.style.getPropertyValue('--tx')) || 0, parseFloat(card.style.getPropertyValue('--ty')) || 0]));
  // Where a card's slot is. The slot stays still while the card moves.
  const point = async (page, index, x = 0.5, y = 0.5) => {
    const box = await page.locator('.slot').nth(index).boundingBox();
    return { x: box.x + box.width * x, y: box.y + box.height * y };
  };

  const phone = await open({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } });
  const cdp = await phone.context().newCDPSession(phone);
  const touch = (type, at) =>
    cdp.send('Input.dispatchTouchEvent', { type, touchPoints: at ? [at] : [] });
  // Touch moves arrive with the next frame, so wait for the expected card. None is -1.
  const liftedIs = (index) => phone.waitForFunction((want) => {
    const up = [...document.querySelectorAll('.card')].flatMap((card, i) => (card.classList.contains('lifted') ? [i] : []));
    return want < 0 ? !up.length : up.length === 1 && up[0] === want;
  }, index);

  // Cards drift out of step until the shared idle timer pauses them.
  const firstFrame = await sceneFrame(phone);
  assert(firstFrame, 'the room is drawn on the phone');
  await roomShade(phone, 1);
  const reflections = await phone.locator('.card .shade').evaluateAll((shades) =>
    shades.map((shade) => {
      const style = getComputedStyle(shade, '::before');
      return [style.backgroundImage, style.pointerEvents];
    }));
  assert(reflections.every(([light, pointer]) => light.includes('radial-gradient') && pointer === 'none'));
  assert(new Set(reflections.map(([light]) => light)).size > 1, 'different card types cast different colours');
  const before = await drift(phone);
  assert.equal(new Set(before).size, 4);
  await phone.waitForTimeout(500);
  assert.notEqual(await sceneFrame(phone), firstFrame);
  (await drift(phone)).forEach((now, i) => assert.notEqual(now, before[i]));

  // The tilt follows the finger with the same angles as a mouse.
  await touch('touchStart', await point(phone, 0, 0.8, 0.2));
  let [up, tx, ty] = (await angles(phone))[0];
  assert(up && tx > 4 && ty > 5);
  const transform = () => phone.locator('.card').first().evaluate((card) => getComputedStyle(card).transform);
  await phone.waitForTimeout(150);
  assert.notEqual(await transform(), 'none');
  const held = (await drift(phone))[0];
  await phone.waitForTimeout(200);
  assert.equal((await drift(phone))[0], held);
  await touch('touchMove', await point(phone, 0, 0.2, 0.8));
  await phone.waitForFunction(() => parseFloat(document.querySelector('.card').style.getPropertyValue('--tx')) < 0);
  [up, tx, ty] = (await angles(phone))[0];
  assert(up && tx < -4 && ty < -5);

  // Sliding hands the tilt to the next card. Letting go plays nothing.
  await touch('touchMove', await point(phone, 1));
  await liftedIs(1);
  await touch('touchEnd');
  await liftedIs(-1);
  await phone.waitForTimeout(400);
  assert.equal(await transform(), 'none');
  await touch('touchStart', await point(phone, 0, 0.5, 0.2));
  await touch('touchMove', await point(phone, 0, 0.5, 0.8));
  await touch('touchEnd');
  await phone.waitForTimeout(100);
  assert.equal(await phone.locator('#panel[open]').count(), 0);
  assert.equal(await phone.textContent('#left'), '44');
  assert.equal(await phone.evaluate(() => scrollY), 0);

  // A tap still previews the card.
  const at = await point(phone, 0);
  await phone.touchscreen.tap(at.x, at.y);
  await phone.waitForSelector('#panel[open] #take');
  await liftedIs(-1);
  await phone.tap('#cancelSupply');
  await phone.emulateMedia({ reducedMotion: 'reduce' });
  await phone.waitForSelector('body.still');
  await roomShade(phone, 1);
  assert.equal(await sceneFrame(phone), null, 'reduced motion stops drawing');
  assert.deepEqual(await drift(phone), ['none', 'none', 'none', 'none']);

  // A mouse at the same spot gives the same angles, without the touch class.
  const desktop = await open({ viewport: { width: 1600, height: 900 } });
  assert(await sceneFrame(desktop));
  assert.equal(await desktop.locator('#scene').evaluate((el) => getComputedStyle(el).pointerEvents), 'none');
  const spot = await point(desktop, 0, 0.2, 0.8);
  await desktop.mouse.move(spot.x, spot.y);
  const mouse = (await angles(desktop))[0];
  assert.equal(mouse[0], false);
  assert(Math.abs(mouse[1] - tx) < 0.5 && Math.abs(mouse[2] - ty) < 0.5, `${mouse} is not ${tx}, ${ty}`);
  // Choose another card immediately after combat, before the monster disappears.
  await phone.emulateMedia({ reducedMotion: 'no-preference' });
  for (const page of [phone, desktop]) {
    await page.keyboard.press('1');
    await page.waitForSelector('#pause:enabled');
    await page.keyboard.press('4');
    const next = await point(page, 2);
    await page.click('#armed');
    if (page === phone) await page.touchscreen.tap(next.x, next.y);
    else await page.mouse.click(next.x, next.y);
    if (page === phone) {
      await page.waitForSelector('#panel[open] #take');
      assert.equal(await page.textContent('#left'), '42');
      await page.tap('#take');
    }
    await page.waitForFunction(() => document.getElementById('left').textContent === '41');
    assert.equal(await page.textContent('#life'), '20 / 20');
  }
  // Without WebGL the plain picture stands in and rooms still change.
  const basic = await open({ viewport: { width: 1600, height: 900 } }, () => {
    const { getContext } = HTMLCanvasElement.prototype;
    HTMLCanvasElement.prototype.getContext = function (type, ...rest) {
      return type.startsWith('webgl') ? null : getContext.call(this, type, ...rest);
    };
  });
  assert(await basic.isHidden('#scene'));
  assert(await basic.isVisible('#world img'));
  const room = await basic.locator('#world img').getAttribute('src');
  await roomShade(basic, 1);
  // Check the start of travel synchronously, even on devices that skip frames.
  assert(await basic.evaluate(() => {
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'a' }));
    return !document.getElementById('veil').classList.contains('dealt');
  }));
  await basic.waitForFunction(() => document.querySelectorAll('#world img').length === 1);
  assert.notEqual(await basic.locator('#world img').getAttribute('src'), room);
  await roomShade(basic, 1);
  assert.deepEqual(errors, []);
  console.log('Motion browser checks passed');
} finally {
  await browser.close();
}
