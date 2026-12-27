// Adventure classes. Difficulties are provisional until playtesting (TASK-17).
// A class becomes playable once its abilities work.
export const heroes = [
  {
    id: 'scoundrel',
    name: 'Scoundrel',
    sheet: 'icons',
    tile: 0,
    motto: 'No magic. No armour. No second chances.',
    style: 'Pure strategy',
    difficulty: 'Hard',
    hp: 20,
    starts: 'Nothing',
    playable: true,
    abilities: [
      ['weapon', 'Wits alone', 'No equipment, abilities or charges. Win with the cards you’re dealt.'],
    ],
  },
  {
    id: 'wizard',
    playable: true,
    name: 'Wizard',
    sheet: 'heroes',
    tile: 0,
    motto: 'Bend the dungeon to your will through ancient and forbidden magic.',
    style: 'Magic and survival',
    difficulty: 'Easy',
    hp: 20,
    charge: { type: 'spell', start: 1 },
    abilities: [
      ['fireball', 'Fireball · 1 charge', 'Choose Fireball in combat to destroy a monster without taking damage.'],
      ['restoration', 'Restoration · 1 charge', 'Open Spells to restore up to 10 health.'],
      ['enchantment', 'Enchantment · 1 charge', 'Open Spells to reset your weapon’s attack limit.'],
    ],
  },
  {
    id: 'ranger',
    name: 'Ranger',
    sheet: 'heroes',
    tile: 1,
    motto: 'A seasoned explorer who survives through preparation and cunning.',
    style: 'Preparation and resource management',
    difficulty: 'Normal',
    hp: 20,
    starts: 'Reusable backpack',
    charge: { type: 'tactical', start: 0 },
    abilities: [
      ['potion', 'Carry · Reusable', 'Store one weapon or potion for later.'],
      ['monster', 'Distract · 1 charge', 'Pin a monster and resolve two other cards in the room.'],
      ['exit', 'Banish · 1 charge', 'Send a monster to the bottom of the dungeon.'],
      ['book', 'Scout · 1 charge', 'Reveal and rearrange the next three cards.'],
    ],
  },
  {
    id: 'knight',
    name: 'Knight',
    sheet: 'heroes',
    tile: 2,
    motto: 'Clad in steel and sworn to stand against the darkness.',
    style: 'Defensive combat',
    difficulty: 'Normal',
    hp: 25,
    charge: { type: 'shield', start: 1 },
    abilities: [
      ['heart', 'Shield Block · 1 charge', 'Discard a monster without taking its damage.'],
      ['weapon', 'Shield Bash · 1 charge', 'Defeat a monster of 7 or lower and restore 3 health.'],
      ['crown', 'Fortify · 1 charge', 'Prevent the next 8 points of combat damage.'],
    ],
  },
];

export function chargeText(hero, count) {
  return `${count} ${hero.charge.type} charge${count === 1 ? '' : 's'}`;
}
