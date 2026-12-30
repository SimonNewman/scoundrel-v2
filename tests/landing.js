import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';
import { preview } from 'vite';
import { ADVENTURE } from '../src/game/features.js';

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
  const launch = page.getByRole('link', { name: 'Try This Dungeon' });
  const descend = page.getByRole('link', { name: 'Meet the Red Dragon' });
  const face = page.getByRole('link', { name: 'Face the Dungeon' });
  const heroes = page.getByRole('link', { name: 'Discover the Adventure heroes' });
  const explore = page.getByRole('link', { name: 'Explore Adventure' });
  const crypt = page.getByRole('link', { name: 'Discover the Daily Dungeon' });
  const today = page.getByRole('link', { name: 'Play Today’s Dungeon' });
  const vault = page.getByRole('link', { name: 'Enter the treasure vault' });
  const begin = page.getByRole('link', { name: 'Start Your First Run' });
  const doors = page.getByRole('link', { name: 'Open the vault doors' });
  const finale = page.getByRole('link', { name: 'Play Scoundrel for Free' });
  const footer = page.getByRole('contentinfo');
  const footerPlay = footer.getByRole('link', { name: 'Play Game' });
  const footerVisible = (device = page) => device.waitForFunction(() =>
    Math.abs(document.querySelector('footer').getBoundingClientRect().bottom - innerHeight) <= 1);
  const sunriseVisible = (device = page) => device.waitForFunction(() =>
    Math.abs(document.querySelector('#sunrise').getBoundingClientRect().top) <= 1 &&
    document.querySelector('.sunrise:not([inert])') &&
    getComputedStyle(document.querySelector('#sunrise-title')).opacity === '1' &&
    document.querySelector('.horizon img').naturalWidth &&
    document.querySelector('.horizon canvas').width === (matchMedia('(max-aspect-ratio: 9/10)').matches ? 216 : 480));
  const vaultVisible = (device = page) => device.waitForFunction(() =>
    Math.abs(document.querySelector('#vault').getBoundingClientRect().top) <= 1 &&
    document.querySelector('.strongroom canvas').width === (matchMedia('(max-aspect-ratio: 9/10)').matches ? 216 : 480) &&
    document.querySelector('.vault:not([inert]) .relics:not([inert])'));
  const cryptVisible = (device = page) => device.waitForFunction(() =>
    Math.abs(document.querySelector('#crypt').getBoundingClientRect().top) <= 1 &&
    document.querySelector('.passage canvas').width === (matchMedia('(max-aspect-ratio: 9/10)').matches ? 216 : 480) &&
    document.querySelector('.crypt:not([inert]) .tablet:not([inert])'));
  const libraryVisible = () => page.waitForFunction(() =>
    Math.abs(document.querySelector('#library').getBoundingClientRect().top) <= 1 &&
    document.querySelector('.stacks canvas').width === (matchMedia('(max-aspect-ratio: 9/10)').matches ? 216 : 480) &&
    document.querySelector('.library:not([inert]) .selection:not([inert])'));
  const checkHero = async (hero) => {
    assert(await page.locator(`.roster input[value="${hero}"]`).isChecked());
    assert(await page.locator('.ability.' + hero).isVisible());
    assert.equal(await explore.getAttribute('href'), './play/?hero=' + hero);
  };
  const forgeVisible = (device = page) => device.waitForFunction(() =>
    Math.abs(document.querySelector('#forge').getBoundingClientRect().top) <= 1 &&
    document.querySelector('.furnace canvas').width === (matchMedia('(max-aspect-ratio: 9/10)').matches ? 216 : 480) &&
    document.querySelectorAll('.hearts .spent').length === 14 && document.querySelector('.forge:not([inert])'));
  const cards = page.locator('.choices button');
  const reset = page.locator('.reset');
  const roomVisible = () => page.waitForFunction(() =>
    Math.abs(document.querySelector('#first-room').getBoundingClientRect().top) <= 1 &&
    document.querySelector('.temple.ready:not([inert])'));
  const discover = page.getByRole('link', { name: 'Discover the Dungeon' });
  const deckVisible = () => page.waitForFunction(() =>
    Math.abs(document.querySelector('#deck').getBoundingClientRect().top) <= 1 &&
    [...document.querySelectorAll('.hand figcaption')].every((el) => getComputedStyle(el).opacity === '1'));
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
  await page.keyboard.press('Enter');
  await roomVisible();
  await page.keyboard.press('Tab');
  assert(await cards.first().evaluate((el) => el === document.activeElement));
  await page.keyboard.press('Space');
  assert(await cards.nth(2).evaluate((el) => el === document.activeElement));
  await page.keyboard.press('Enter');
  assert.match(await cards.last().textContent(), /Fists · −14 HP/);
  await page.setViewportSize({ width: 390, height: 844 });
  await roomVisible();
  await cards.last().click();
  assert.equal(await page.textContent('.health span'), '6 / 20');
  assert.match(await page.textContent('#prompt'), /Remedy follows/);
  await descend.click();
  await forgeVisible();
  await page.keyboard.press('Tab');
  assert(await face.evaluate((el) => el === document.activeElement));
  assert(await page.locator('.temple').evaluate((el) => el.inert));
  await page.keyboard.press('Tab');
  if (ADVENTURE) {
    assert(await heroes.evaluate((el) => el === document.activeElement));
    await page.keyboard.press('Enter');
    await libraryVisible();
    assert(await page.locator('.forge').evaluate((el) => el.inert));
    await page.keyboard.press('Tab');
    await checkHero('wizard');
    await page.keyboard.press('ArrowRight');
    await checkHero('ranger');
    await page.keyboard.press('Tab');
    assert(await explore.evaluate((el) => el === document.activeElement));
    await page.keyboard.press('Tab');
  }
  assert(await crypt.evaluate((el) => el === document.activeElement));
  await page.keyboard.press('Enter');
  await cryptVisible();
  assert(await page.locator(ADVENTURE ? '.library' : '.forge').evaluate((el) => el.inert));
  await page.keyboard.press('Tab');
  assert(await page.locator('.stones input:checked').evaluate((el) => el === document.activeElement));
  assert.match(await page.innerText('.tally'), /Room 15.*1 left/s);
  await page.keyboard.press('ArrowLeft');
  assert.match(await page.innerText('.tally'), /Room 14.*9 left/s);
  await page.keyboard.press('Tab');
  assert(await today.evaluate((el) => el === document.activeElement));
  await page.keyboard.press('Tab');
  assert(await vault.evaluate((el) => el === document.activeElement));
  await page.keyboard.press('Enter');
  await vaultVisible();
  assert(await page.locator('.crypt').evaluate((el) => el.inert));
  await page.keyboard.press('Tab');
  assert(await page.locator('.medal input').evaluate((el) => el === document.activeElement));
  assert.match(await page.innerText('.inscription'), /Against All Odds.*1 HP/s);
  await page.keyboard.press('ArrowRight');
  assert.match(await page.innerText('.inscription'), /Practice.*Undo/s);
  await page.keyboard.press('Tab');
  assert(await begin.evaluate((el) => el === document.activeElement));
  await page.keyboard.press('Tab');
  assert(await doors.evaluate((el) => el === document.activeElement));
  await page.keyboard.press('Enter');
  await sunriseVisible();
  assert(await page.locator('.vault').evaluate((el) => el.inert));
  await page.keyboard.press('Tab');
  assert(await finale.evaluate((el) => el === document.activeElement));
  await page.keyboard.press('Tab');
  assert(await footerPlay.evaluate((el) => el === document.activeElement));
  await page.keyboard.press('Shift+Tab');
  assert(await finale.evaluate((el) => el === document.activeElement));
  await page.keyboard.press('End');
  await footerVisible();
  await page.setViewportSize({ width: 844, height: 390 });
  await footerVisible();
  await footer.getByRole('link', { name: 'Back to top' }).click();
  await page.waitForFunction(() => scrollY === 0 && location.hash === '#entrance');
  await page.keyboard.press('Tab');
  assert(await play.evaluate((el) => el === document.activeElement));
  await page.goBack();
  await footerVisible();
  await page.goForward();
  await page.waitForFunction(() => scrollY === 0);
  await page.goBack();
  await footerVisible();
  await page.goBack();
  await vaultVisible();
  assert(await page.locator('.glass input').isChecked());
  await page.goBack();
  await cryptVisible();
  assert.match(await page.innerText('.tally'), /Room 14.*9 left/s);
  if (ADVENTURE) {
    await page.goBack();
    await libraryVisible();
    await checkHero('ranger');
    await page.setViewportSize({ width: 390, height: 844 });
    await libraryVisible();
  }
  await page.goBack();
  await forgeVisible();
  await page.setViewportSize({ width: 844, height: 390 });
  await forgeVisible();
  await page.setViewportSize({ width: 390, height: 844 });
  await forgeVisible();
  await page.goBack();
  await roomVisible();
  assert.equal(await page.textContent('.health span'), '6 / 20');
  await reset.click();
  await page.goBack();
  await deckVisible();
  await page.keyboard.press('Home');
  await page.waitForFunction(() => scrollY === 0);
  assert.equal(await page.locator('h1').evaluate((el) => getComputedStyle(el).opacity), '1');

  for (const [width, height] of [[320, 568], [390, 844], [568, 320], [844, 390], [768, 1024], [1440, 900]]) {
    await page.setViewportSize({ width, height });
    await page.waitForFunction(() => document.querySelector('.valley img').naturalWidth);
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    // Use the actual anchor positions to avoid adding rounded viewport units.
    for (const progress of [0, .5, 1, 1.5, 2, 2.3, 2.7, 3, 3.2, 3.5, 4, 4.2, 4.6, 5, 5.2, 5.4, 5.7, 6, 6.2, 6.5, 6.8, 7, 7.2, 7.45, 7.7, 8, 7, 6, 5, 4, 3, 2, 1.5, 0]) {
      await page.evaluate((progress) => {
        const stops = [0, ...['.gallery', '#deck', '#first-room', '#forge', '#library', '#crypt', '#vault', '#sunrise']
          // Without the library its stop falls on the forge, which leads to the crypt.
          .map((selector) => (document.querySelector(selector) ?? document.querySelector('#forge')).getBoundingClientRect().top + scrollY)];
        const top = stops[Math.floor(progress)] * (1 - progress % 1) + stops[Math.ceil(progress)] * (progress % 1);
        scrollTo({ top, behavior: 'instant' });
      }, progress);
      await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
      const action = progress > 7.23 ? finale : progress > 6.24 ? begin : progress > 5.22 ? today : ADVENTURE && progress > 4.25 ? explore : progress > 3 ? face : progress > 2.48 ? launch : progress > 1 ? enter : play;
      const box = await action.boundingBox();
      assert(box.y >= 0 && box.y + box.height <= height, 'Play stays on screen during travel');
      await action.click({ trial: true });
      if (ADVENTURE && progress === 5.2) assert(await page.locator('.roster').isHidden());
      if (progress === 5.7) {
        const lit = await page.locator('.stones label').evaluateAll((items) =>
          items.filter((el) => +getComputedStyle(el).opacity === 1).length);
        assert(lit > 0 && lit < 15);
      }
      if (progress === 7.45) {
        assert(await page.locator('.doors').isVisible());
        assert.match(await page.locator('.doors i').first().evaluate((el) => el.style.transform), /^rotateY\([1-9]/);
      }
      if (progress === 8) {
        await sunriseVisible();
        assert(await page.locator('.doors').isHidden());
        const title = await page.locator('#sunrise-title').boundingBox();
        assert(title.y >= 0 && title.y + title.height < box.y);
        assert(box.x >= 0 && box.x + box.width <= width);
        assert(Math.abs((await footer.boundingBox()).y - height) <= 1);
        await footer.evaluate((el) => el.scrollIntoView({ behavior: 'instant' }));
        await footerVisible();
        const links = await footer.locator('a').all();
        assert.equal(links.length, 4);
        for (const link of links) {
          const rect = await link.boundingBox();
          assert(rect.height >= 44 && rect.x >= 0 && rect.x + rect.width <= width && rect.y > 0);
          await link.click({ trial: true });
        }
      }
      if (progress === 7) {
        await vaultVisible();
        for (const item of ['medal', 'glass', 'die', 'cup', 'journal']) {
          await page.locator('.relics .' + item + ' input').check();
          assert(await page.locator('.inscription .' + item).isVisible());
          const copy = await page.locator('.inscription').boundingBox();
          const row = await page.locator('.relics').boundingBox();
          assert(copy.y + copy.height < row.y && row.y + row.height < box.y,
            `${item} overlaps controls at ${width} × ${height}`);
          assert(row.x >= 0 && row.x + row.width <= width);
        }
      }
      if (progress === 6) {
        await cryptVisible();
        assert.equal(await page.locator('.stones input').count(), 15);
        const parts = await page.locator('.crypt header, .tablet, .sharing, .today').evaluateAll((items) =>
          items.map((el) => el.getBoundingClientRect().toJSON()));
        for (const [i, rect] of parts.entries()) {
          assert(rect.left >= 0 && rect.top >= 0 && rect.right <= width && rect.bottom <= height);
          for (const other of parts.slice(0, i))
            assert(rect.left >= other.right || rect.right <= other.left || rect.top >= other.bottom ||
              rect.bottom <= other.top, `crypt overlap at ${width} × ${height}`);
        }
      }
      if (ADVENTURE && progress === 5) {
        await libraryVisible();
        await checkHero('ranger');
        for (const hero of ['scoundrel', 'wizard', 'ranger']) {
          await page.locator(`.roster input[value="${hero}"]`).check();
          await checkHero(hero);
          const copy = await page.locator('.ability.' + hero).boundingBox();
          assert(copy.x >= 0 && copy.x + copy.width <= width && copy.y + copy.height < box.y,
            `${hero} clipped at ${width} × ${height}`);
        }
      }
      if (progress === 4) {
        await forgeVisible();
        assert.equal(await page.locator('.hearts .heart:not(.spent)').count(), 6);
        assert(await page.locator('.dragon img').evaluate((el) => el.naturalWidth > 0));
        const copy = await page.locator('.warning').boundingBox();
        assert(copy.y >= 0 && copy.y + copy.height < box.y && copy.x >= 0 && copy.x + copy.width <= width,
          `forge text clipped at ${width} × ${height}`);
      }
      if (progress === 1.5) {
        const captions = await page.locator('.hand figcaption').evaluateAll((items) => items.map((el) => +getComputedStyle(el).opacity));
        assert(captions[0] > 0 && captions[2] === 0, 'the monster appears before the potion');
      }
      if (progress === 3) {
        await roomVisible();
        assert.equal(await page.textContent('.blade span'), 'Unarmed');
        assert.equal(await page.locator('.choices button:enabled').count(), 1);
        for (const item of await page.locator('.choices button, .readout, .prompt, .temple h2').all()) {
          const rect = await item.boundingBox();
          assert(rect.x >= 0 && rect.x + rect.width <= width && rect.y >= 0 && rect.y + rect.height < box.y,
            `temple clipped at ${width} × ${height}`);
        }
      }
      if (progress === 2) {
        await deckVisible();
        const faces = page.locator('.hand img');
        assert.equal(await faces.count(), 3);
        assert(await faces.evaluateAll((images) => images.every((el) => el.naturalWidth > 0)));
        for (const item of await page.locator('.hand img, .hand figcaption').all()) {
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
  await enter.click();
  await roomVisible();
  assert(await page.evaluate(() => scrollY === 2 * innerHeight));
  await cards.first().click();
  await cards.last().click();
  assert.equal(await page.textContent('.health span'), '15 / 20');
  assert.match(await page.textContent('.blade span'), /14 or less/);
  await cards.nth(1).click();
  assert.equal(await page.textContent('.health span'), '19 / 20');
  assert.match(await page.textContent('#prompt'), /Elder Root follows/);
  assert.equal(await page.locator('.choices button:enabled').count(), 0);
  await descend.click();
  await forgeVisible();
  assert(await page.evaluate(() => scrollY === 3 * innerHeight));
  const extra = ADVENTURE ? 1 : 0;
  if (ADVENTURE) {
    await heroes.click();
    await libraryVisible();
    assert(await page.evaluate(() => scrollY === 4 * innerHeight));
  }
  await crypt.click();
  await cryptVisible();
  assert(await page.evaluate((extra) => scrollY === (4 + extra) * innerHeight, extra));
  await vault.click();
  await vaultVisible();
  assert(await page.evaluate((extra) => scrollY === (5 + extra) * innerHeight, extra));
  await page.locator('.medal input').check();
  await doors.click();
  await sunriseVisible();
  assert(await page.evaluate((extra) => scrollY === (6 + extra) * innerHeight, extra));
  await page.keyboard.press('End');
  await footerVisible();
  await footer.getByRole('link', { name: 'Daily Dungeon' }).click();
  await cryptVisible();
  await page.goBack();
  await footerVisible();
  assert.equal(await page.evaluate(() => document.getAnimations().length), 0);
  await page.goBack();
  await vaultVisible();
  assert.equal(await page.evaluate(() => document.getAnimations().length), 0);
  await page.goBack();
  await cryptVisible();
  assert.equal(await page.evaluate(() => document.getAnimations().length), 0);
  if (ADVENTURE) {
    await page.goBack();
    await libraryVisible();
  }
  await page.goBack();
  await forgeVisible();
  await page.goBack();
  await roomVisible();
  assert.equal(await page.evaluate(() => localStorage.length), 0);
  assert(!requests.some((url) => /\/play\/|\.mp3|\/(bosses|weapons|potions)-/.test(url)), 'game media loaded early');

  await launch.click();
  await page.waitForSelector('#newRun');
  assert.equal(page.url(), home + 'play/?seed=ACES');
  assert.equal(await page.inputValue('#seed'), 'ACES');
  await page.click('#start');
  await page.waitForSelector('#pause:enabled');
  assert.deepEqual(await page.locator('#hand .cardname').allTextContents(),
    ['Frostfang', 'Remedy', 'Elder Root', 'Red Dragon']);
  await page.click('#hand .card[data-index="0"]');
  await page.waitForFunction(() => JSON.parse(localStorage['scoundrel.run']).moves.length === 1);
  const save = () => page.evaluate(() => localStorage['scoundrel.run']);
  const saved = await save();
  await page.goBack();
  await roomVisible();
  await launch.click();
  await page.waitForSelector('#newRun');
  assert.equal(await save(), saved);
  await page.click('#start');
  assert.equal(await page.textContent('#back'), 'Keep Saved Run');
  await page.click('#back');
  assert.equal(await save(), saved);
  await page.click('#continue');
  await page.waitForSelector('#pause:enabled');
  assert.equal(await page.locator('#hand .card').count(), 3);
  await page.goto(home);
  await play.click();
  assert.equal(page.url(), home + 'play/');
  await page.waitForSelector('main:not([inert]) #continue');
  assert.match(await page.textContent('#continue'), /Classic · Room 1 · 20 HP/);
  await page.click('#playGame');
  assert.equal(await page.inputValue('#seed'), '');
  if (ADVENTURE) {
    await page.goto(home + '#library');
    await libraryVisible();
    await page.getByRole('radio', { name: 'Ranger' }).check();
    await explore.click();
    await page.waitForSelector('#playHero');
    assert.equal(page.url(), home + 'play/?hero=ranger');
    assert.equal(await page.textContent('.tab.selected'), 'Ranger');
    assert.equal(await save(), saved);
    await page.click('#playHero');
    await page.click('#back');
    assert.equal(await save(), saved);
    assert(await page.locator('#continue').isVisible());
    await page.goBack();
    await libraryVisible();
    await checkHero('ranger');
  } else {
    const mentions = /\badventure\b|\bwizard\b|\branger\b|\bshrines?\b|\?hero=/i;
    await page.goto(home);
    assert.doesNotMatch(await page.content(), mentions);
    assert(!requests.some((url) => /library|adventurers|wizard|ranger|shrine/.test(url)), 'Adventure media was loaded');
    // Links shared while the mode was public still open the game.
    await page.goto(home + 'play/?hero=ranger');
    await page.waitForSelector('main:not([inert]) #continue');
    assert.equal(await page.locator('#playHero').count(), 0);
  }
  await page.goto(home + 'play/?hero=knight');
  await page.waitForSelector('main:not([inert]) #continue');
  assert.equal(await page.locator('#playHero').count(), 0);
  assert.equal(await save(), saved);
  // Visiting a Daily link must never start the attempt or disturb Continue.
  await page.clock.setFixedTime(new Date('2027-01-15T12:00:00'));
  await page.goto(home + '#crypt');
  await cryptVisible();
  await today.click();
  await page.waitForSelector('#playDaily');
  assert.equal(page.url(), home + 'play/?daily=1');
  const dailySave = () => page.evaluate(() => localStorage.getItem('scoundrel.daily'));
  assert.equal(await page.textContent('#panelTitle'), 'Daily Dungeon #20');
  assert.equal(await dailySave(), null);
  await page.click('#close');
  assert.equal(await dailySave(), null);
  assert.equal(await save(), saved);
  await page.goBack();
  await cryptVisible();
  await today.click();
  await page.click('#playDaily');
  await page.waitForSelector('#pause:enabled');
  const waiting = await dailySave();
  assert.deepEqual(JSON.parse(waiting)['2027-01-15'], { moves: [] });
  await page.reload();
  await page.waitForSelector('#playDaily');
  assert.equal(await page.textContent('#playDaily'), 'Resume');
  assert.equal(await dailySave(), waiting);
  await page.click('#close');
  assert.equal(await save(), saved);
  // A completed day stays shareable until the next local date.
  const result = JSON.stringify({ '2027-01-15': {
    won: false, score: -90, hp: 0, avoids: 0, slain: 2, rooms: [-12, -8],
  } });
  await page.evaluate((value) => localStorage.setItem('scoundrel.daily', value), result);
  await page.reload();
  await page.waitForSelector('#shareDaily');
  assert(await page.locator('#practiceDaily').isVisible());
  assert.equal(await page.locator('#playDaily').count(), 0);
  await page.clock.setFixedTime(new Date('2027-01-16T00:01:00'));
  await page.reload();
  await page.waitForSelector('#playDaily');
  assert.equal(await page.textContent('#panelTitle'), 'Daily Dungeon #21');
  assert.equal(await page.textContent('#playDaily'), 'Play');
  assert.equal(await dailySave(), result);
  assert.equal(await save(), saved);
  await page.goto(home + '#vault');
  await vaultVisible();
  await begin.click();
  assert.equal(page.url(), home + 'play/');
  await page.waitForSelector('main:not([inert]) #continue');
  assert.equal(await save(), saved);
  assert.equal(await dailySave(), result);
  assert.equal(await page.evaluate(() => localStorage.getItem('scoundrel.classic.achievements')), null);
  await page.goto(home + '#sunrise');
  await sunriseVisible();
  await finale.click();
  assert.equal(page.url(), home + 'play/');
  await page.waitForSelector('main:not([inert]) #continue');
  assert.equal(await save(), saved);
  assert.equal(await dailySave(), result);
  await page.goto(home + '#footer');
  await footerVisible();
  await footerPlay.click();
  assert.equal(page.url(), home + 'play/');
  await page.waitForSelector('main:not([inert]) #continue');
  assert.equal(await save(), saved);
  assert.equal(await dailySave(), result);
  const phone = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  await phone.goto(home + '#first-room');
  await phone.waitForSelector('.temple.ready');
  for (const index of [0, 3, 2]) await phone.locator('.choices button').nth(index).tap();
  assert.match(await phone.textContent('#prompt'), /Remedy follows/);
  await phone.locator('.reset').tap();
  assert.equal(await phone.textContent('.health span'), '20 / 20');
  await phone.locator('.choices button').first().tap();
  await phone.keyboard.press('End');
  await footerVisible(phone);
  // The address still says #first-room after scrolling all the way down.
  await phone.getByRole('link', { name: 'Try a Room' }).tap();
  await phone.waitForFunction(() =>
    Math.abs(document.querySelector('#first-room').getBoundingClientRect().top) <= 1 &&
    document.querySelector('.temple:not([inert]) .played'));
  assert.match(await phone.textContent('.blade span'), /Frostfang/);
  await phone.goBack();
  await footerVisible(phone);
  await phone.locator('#sunrise').evaluate((el) => el.scrollIntoView({ behavior: 'instant' }));
  await sunriseVisible(phone);
  await phone.locator('#vault').evaluate((el) => el.scrollIntoView({ behavior: 'instant' }));
  await vaultVisible(phone);
  await phone.getByRole('radio', { name: 'Seeds' }).tap();
  assert.match(await phone.innerText('.inscription'), /ACES/);
  await phone.getByRole('radio', { name: 'Continue' }).tap();
  assert.match(await phone.innerText('.inscription'), /Daily runs save separately/);
  await phone.locator('.vault .descend').tap();
  await sunriseVisible(phone);
  await phone.goBack();
  await vaultVisible(phone);
  await phone.locator('#crypt').evaluate((el) => el.scrollIntoView({ behavior: 'instant' }));
  await cryptVisible(phone);
  await phone.locator('.stones input').first().tap();
  assert.match(await phone.innerText('.tally'), /Room 1.*13 left/s);
  await phone.locator('#first-room').evaluate((el) => el.scrollIntoView({ behavior: 'instant' }));
  await phone.waitForSelector('.temple:not([inert]) .played');
  assert.match(await phone.textContent('.blade span'), /Frostfang/);
  for (const index of [2, 1]) await phone.locator('.choices button').nth(index).tap();
  await phone.locator('.temple .descend').tap();
  await forgeVisible(phone);
  await phone.goBack();
  await phone.waitForFunction(() =>
    Math.abs(document.querySelector('#first-room').getBoundingClientRect().top) <= 1 &&
    document.querySelector('.temple:not([inert]) .held'));
  assert.match(await phone.textContent('#prompt'), /Red Dragon follows/);
  await phone.goto(home + '#forge');
  await forgeVisible(phone);
  await phone.locator('.challenge .play').tap();
  await phone.waitForURL(home + 'play/', { waitUntil: 'commit' });
  assert.equal(phone.url(), home + 'play/');
  if (ADVENTURE) {
    await phone.goto(home + '#library');
    await phone.waitForSelector('.selection:not([inert]) input');
    await phone.getByRole('radio', { name: 'Scoundrel' }).tap();
    assert(await phone.locator('.ability.scoundrel').isVisible());
    await phone.getByRole('radio', { name: 'Wizard' }).tap();
    await phone.locator('.explore').tap();
    await phone.waitForSelector('#playHero');
    assert.equal(await phone.textContent('.tab.selected'), 'Wizard');
    assert.equal(await phone.evaluate(() => localStorage.getItem('scoundrel.run')), null);
    await phone.tap('#playHero');
    await phone.waitForSelector('#pause:enabled');
    assert.equal(await phone.textContent('#left'), '46');
  }
  await phone.goto(home + '#sunrise');
  await sunriseVisible(phone);
  await phone.locator('.finale').tap();
  await phone.waitForURL(home + 'play/', { waitUntil: 'commit' });
  await phone.close();
  const staticPage = await browser.newPage({ javaScriptEnabled: false });
  await staticPage.goto(home);
  assert.equal(await staticPage.locator('.deal .play').getAttribute('href'), './play/');
  assert(await staticPage.locator('.encounter').isHidden());
  assert(await staticPage.locator('.dragon img').isVisible());
  assert.equal(await staticPage.locator('.challenge .play').getAttribute('href'), './play/');
  assert.equal(await staticPage.locator('.today').getAttribute('href'), './play/?daily=1');
  assert.equal(await staticPage.locator('.begin').getAttribute('href'), './play/');
  assert(await staticPage.locator('.inscription .medal').isVisible());
  assert.equal(await staticPage.locator('.finale').getAttribute('href'), './play/');
  assert(await staticPage.locator('.horizon img').isVisible());
  assert.equal(await staticPage.locator('footer a').first().getAttribute('href'), './play/');
  assert.equal(await staticPage.getByRole('link', { name: 'Card Guide' }).getAttribute('href'), '#deck');
  assert.equal(await staticPage.locator('footer a[href="#first-room"]').count(), 0);
  await staticPage.close();
  assert.deepEqual(errors, []);
  console.log('Landing, temple, forge, library, crypt, vault, sunrise, footer, Play and saved game checks passed');
} finally {
  await browser.close();
  await server.close();
}
