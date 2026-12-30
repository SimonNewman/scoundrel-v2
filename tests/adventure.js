import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright-core';
import * as Rules from '../src/game/rules.js';
import { heroes } from '../src/game/heroes.js';
import { output } from '../scripts/output.js';

const browser = await chromium.launch({ executablePath: process.env.CHROME });
try {
  const page = await browser.newPage({
    offline: true, reducedMotion: 'reduce', hasTouch: true, isMobile: true,
    viewport: { width: 320, height: 568 },
  });
  page.setDefaultTimeout(5000);
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto(pathToFileURL(output + '/play/index.html').href);

  const pixels = (selector) => page.locator(selector).evaluate((canvas) => canvas.toDataURL());
  let spellArt;
  // Seed 901 deals Shrines in slots 1 and 3. Only Knight needs the test override.
  for (const [i, type, start] of [[2, 'tactical', 0], [3, 'shield', 1], [1, 'spell', 1]]) {
    await page.tap('#playGame');
    await page.fill('#seed', '901');
    await page.tap('#adventure');
    await page.locator('.tab').nth(i).tap();
    if (i === 1) {
      assert.match(await page.textContent('.page'), /46 cards including two Shrines/);
      spellArt = await page.locator('.adventure .row canvas').evaluateAll((items) => items.map((c) => c.toDataURL()));
      assert.equal(new Set(spellArt).size, 3);
    } else if (i === 2) {
      assert(await page.isEnabled('#playHero'));
      const icons = await page.locator('.adventure .row canvas').evaluateAll((items) => items.map((c) => c.toDataURL()));
      assert.equal(new Set(icons).size, 4);
    } else {
      await page.locator('#playHero').evaluate((button) => { button.disabled = false; });
    }
    await page.tap('#playHero');
    assert.equal(await page.textContent('#left'), '46');
    assert.deepEqual(await page.locator('.joker .cardname').allTextContents(), ['Shrine', 'Shrine']);
    const charges = page.locator('#charges');
    assert(await charges.isVisible());
    const initial = await charges.textContent();
    assert.equal(initial, start ? `1 ${type} charge` : '0 tactical charges');
    await page.tap('.joker[data-index="0"]');
    assert.equal(await page.textContent('#panelTitle'), 'Shrine');
    assert.match(await page.textContent('#panel'), new RegExp('1 ' + type + ' charge'));
    assert.equal(await page.textContent('#take'), 'Channel Power');
    await page.tap('#cancelSupply');
    assert.equal(await charges.textContent(), initial);
    await page.tap('.joker[data-index="0"]');
    await page.tap('#take');
    await page.waitForSelector('#pause:enabled');
    assert.equal(await charges.textContent(), `${start + 1} ${type} charge${start ? 's' : ''}`);
    await page.keyboard.press('3');
    await page.waitForSelector('#pause:enabled');
    assert.equal(await charges.textContent(), `${start + 2} ${type} charges`);
    if (i === 2) {
      await page.tap('#tactics');
      assert(await page.isDisabled('#unpack'));
      await page.tap('#scout');
      assert.equal(await charges.textContent(), '1 tactical charge');
      await page.tap('#close');
      await page.keyboard.press('t');
      await page.tap('#scout');
      await page.getByRole('button', { name: 'Move Dagger up' }).tap();
      await page.tap('#confirmOrder');
      await page.tap('.card[data-index="3"]');
      assert(await page.isDisabled('#distract'));
      await page.tap('#banish');
      await page.waitForSelector('#pause:enabled');
      assert.equal(await charges.textContent(), '0 tactical charges');
      assert.equal(await page.textContent('.card[data-index="0"] .cardname'), 'Dagger');
      await page.tap('.weapon.card');
      await page.tap('#carry');
      await page.waitForSelector('#pause:enabled');
      await page.reload();
      await page.tap('#continue');
      await page.tap('#tactics');
      assert.match(await page.textContent('#unpack'), /Dagger/);
      await page.tap('#unpack');
      assert.match(await page.textContent('#weaponText'), /Dagger/);
      // Banish returns the monster to the deck. Only two Shrines and the Dagger left play.
      assert.equal(await page.textContent('#left'), '43');

      // Spend one charge to Banish, then Distract at the start of room two.
      await page.tap('#pause');
      await page.tap('#restartSeed');
      await page.tap('#confirm');
      for (const key of ['1', '3']) {
        await page.keyboard.press(key);
        await page.waitForSelector('#pause:enabled');
      }
      await page.keyboard.press('4');
      await page.tap('#banish');
      await page.waitForSelector('#pause:enabled');
      await page.keyboard.press('2');
      await page.tap('#distract');
      assert(await page.isDisabled('.card[data-index="1"]'));
      assert.equal(await page.textContent('#prompt'), 'Choose 2 more cards');
      assert.equal(await charges.textContent(), '0 tactical charges');
      await page.tap('.weapon.card');
      await page.tap('#take');
      await page.waitForSelector('#pause:enabled');
      await page.tap('.potion.card');
      await page.tap('#take');
      await page.waitForSelector('#pause:enabled');
      assert.equal(await page.textContent('#room'), 'Room 3 / 16');
      assert(await page.isEnabled('.card[data-index="1"]'));
      await page.tap('#pause');
      await page.tap('#restartSeed');
      await page.tap('#confirm');
    }
    if (i === 1) {
      await page.keyboard.press('4');
      assert.equal(await pixels('#fireball canvas'), spellArt[0]);
      await page.tap('#fireball');
      await page.waitForSelector('#pause:enabled');
      assert.equal(await charges.textContent(), '2 spell charges');
      assert.equal(await page.textContent('#life'), '20 / 20');
      assert.equal(await page.textContent('#room'), 'Room 2 / 16');
      await page.reload();
      await page.tap('#continue');
      assert.equal(await charges.textContent(), '2 spell charges');
      assert.equal(await page.textContent('#left'), '43');
      // Return to a fresh run so starting the Scoundrel needs no overwrite prompt.
      await page.tap('#pause');
      await page.tap('#restartSeed');
      await page.tap('#confirm');
      assert.equal(await charges.textContent(), '1 spell charge');
    }
    await page.tap('#pause');
    await page.tap('#quit');
    await page.tap('#confirm');
  }

  // Mirror a complete Scoundrel run using the same seed as the browser.
  const seed = 'TEST';
  const model = Rules.start(seed, undefined, heroes[0]);
  await page.tap('#playGame');
  await page.fill('#seed', seed);
  await page.tap('#adventure');
  assert.deepEqual(await page.locator('.tab').allTextContents(), ['Scoundrel', 'Wizard', 'Ranger', 'Knight']);
  const portraits = new Set();
  for (const [i, ability] of [[1, 'Fireball'], [2, 'Scout'], [3, 'Fortify']]) {
    await page.locator('.tab').nth(i).tap();
    assert.match(await page.textContent('.page'), new RegExp(ability));
    assert.match(await page.textContent('.page'), /provisional/);
    assert.equal(await page.isDisabled('#playHero'), i === 3);
    portraits.add(await page.locator('.hero-card canvas').evaluate((c) => c.toDataURL()));
  }
  assert.equal(portraits.size, 3);
  await page.locator('.tab').first().tap();
  assert.match(await page.textContent('.page'), /44 cards/);
  assert.doesNotMatch(await page.textContent('.page'), /merchant/i);
  await page.tap('#playHero');
  assert.equal(await page.textContent('#life'), '20 / 20');
  assert(await page.isHidden('#charges'));
  assert.equal(await page.textContent('#room'), 'Room 1 / 15');
  assert.equal(await page.textContent('#left'), '44');
  assert.match(await page.textContent('#weaponText'), /Bare Hands/);
  while (!model.done) {
    const monster = model.hand.findIndex((c) => c?.type === 'monster');
    const index = monster < 0 ? model.hand.findIndex(Boolean) : monster;
    await page.tap(`.card[data-index="${index}"]`);
    await page.tap(monster < 0 ? '#take' : '#bare');
    Rules.play(model, index);
    await page.waitForSelector(model.done ? '.summary' : '#pause:enabled');
  }
  assert.match(await page.textContent('.summary'), new RegExp(`Room ${model.room} / 15`));
  assert.equal(await page.locator('#unlocked').count(), 0);
  assert.deepEqual(await page.evaluate(() => Object.keys(localStorage)), []);
  await page.tap('#replay');
  assert.equal(await page.textContent('#left'), '44');
  await page.tap('#pause');
  await page.tap('#quit');
  await page.tap('#confirm');
  await page.tap('#playGame');
  await page.fill('#seed', 'TEST');
  await page.tap('#start');
  assert(await page.isHidden('#charges'));
  assert.equal(await page.textContent('#left'), '44');
  assert.equal(await page.textContent('#room'), 'Room 1 / 15');
  assert(await page.isHidden('#spells'));
  assert(await page.isHidden('#tactics'));
  await page.tap('#pause');
  await page.tap('#quit');
  await page.tap('#confirm');

  // Equip the Dagger and defeat the Hydra. The Red Dragon is now
  // above the weapon limit, and a Shrine is available for a second spell.
  await page.tap('#playGame');
  await page.fill('#seed', '47892');
  await page.tap('#adventure');
  await page.locator('.tab').nth(1).tap();
  await page.tap('#playHero');
  await page.tap('#spells');
  assert.equal(await pixels('#restoration canvas'), spellArt[1]);
  assert.equal(await pixels('#enchantment canvas'), spellArt[2]);
  assert(await page.isDisabled('#restoration'));
  assert(await page.isDisabled('#enchantment'));
  await page.tap('#cancelSpells');
  await page.tap('.weapon.card');
  await page.tap('#take');
  await page.waitForSelector('#pause:enabled');
  await page.tap('.card[data-index="1"]');
  await page.tap('#armed');
  await page.waitForSelector('#pause:enabled');
  assert.equal(await page.textContent('#life'), '10 / 20');
  await page.tap('.card[data-index="3"]');
  assert(await page.isDisabled('#armed'));
  await page.tap('#cancelFight');
  await page.keyboard.press('s');
  await page.tap('#enchantment');
  assert.equal(await page.textContent('#charges'), '0 spell charges');
  await page.tap('.card[data-index="3"]');
  assert(await page.isEnabled('#armed'));
  assert(await page.isDisabled('#fireball'));
  await page.tap('#cancelFight');
  await page.tap('.joker');
  await page.tap('#take');
  await page.waitForSelector('#pause:enabled');
  await page.tap('#spells');
  await page.tap('#restoration');
  assert.equal(await page.textContent('#life'), '20 / 20');
  assert.equal(await page.textContent('#charges'), '0 spell charges');
  assert.equal(await page.textContent('#left'), '43');
  assert.deepEqual(errors, []);
  console.log('Adventure browser checks passed');
} finally {
  await browser.close();
}
