const KEY = 'scoundrel.classic.achievements';
const won = (s) => s.done === 'won';

// Ids are saved in players' browsers, so keep them stable.
export const achievements = [
  ['first-blood', 'First Blood', 'Defeat your first monster', (s) => s.slain > 0],
  ['dungeon-delver', 'Dungeon Delver', 'Complete your first dungeon', won],
  ['against-all-odds', 'Against All Odds', 'Win with 1 health remaining', (s) => won(s) && s.hp === 1],
  ['unscathed', 'Unscathed', 'Win with full health', (s) => won(s) && s.hp === 20],
  ['perfect-score', 'Perfect Score', 'Score 30 points', (s) => won(s) && s.score === 30],
  [
    'david-and-goliath',
    'David and Goliath',
    'Defeat an Ace (value 14) barehanded and survive',
    (s, event) => event?.card.type === 'monster' && event.card.value === 14 && !event.armed,
  ],
  ['master-swordsman', 'Master Swordsman', 'Defeat six monsters with one weapon', (s) => s.kills.length >= 6],
  ['pacifists-luck', 'Pacifist’s Luck', 'Avoid five rooms in one run', (s) => s.avoids >= 5],
  ['true-scoundrel', 'True Scoundrel', 'Win without avoiding a room', (s) => won(s) && !s.avoids],
].map(([id, name, text, test]) => ({ id, name, text, test }));

// Keeps unlocks for this visit when storage is blocked.
const session = new Set();

export function readUnlocked() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (Array.isArray(saved)) return new Set([...saved, ...session]);
  } catch {
    // Storage can be blocked or hold invalid JSON.
  }
  return new Set(session);
}

// Call after each scored play or avoidance. Returns the ids that are new to this player.
export function award(s, event) {
  // A fatal blow earns nothing. Earlier plays in the run were already checked.
  if (s.done === 'lost') return [];
  const unlocked = readUnlocked();
  const fresh = achievements.filter((a) => !unlocked.has(a.id) && a.test(s, event)).map((a) => a.id);
  if (!fresh.length) return fresh;
  fresh.forEach((id) => session.add(id));
  try {
    localStorage.setItem(KEY, JSON.stringify([...unlocked, ...fresh]));
  } catch {
    // The session copy still counts, and the result screen reports that saving failed.
  }
  return fresh;
}
