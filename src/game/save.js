import { start, practice, replay } from './rules.js';
import { randomSeed } from './deck.js';
import { ADVENTURE } from './features.js';
import { heroes } from './heroes.js';

// Holds the one unfinished Classic, Practice or Adventure run. daily.js saves the Daily.
const KEY = 'scoundrel.run';
// Holds the run for this visit when the browser refuses to save.
let session;

const movesOf = (s) => s.practiceMoves ?? s.moves;
// Every card still to come, so a run saved under different rules is not resumed as another one.
const fingerprint = (s) =>
  [s.hp, s.room, ...[...s.hand, ...s.deck].map((c) => c?.id ?? '-')].join(' ');

function read() {
  if (session !== undefined) return session;
  try {
    return JSON.parse(localStorage.getItem(KEY));
  } catch {
    // Storage can be blocked or hold invalid JSON.
    return null;
  }
}

function write(run) {
  try {
    if (run) localStorage.setItem(KEY, JSON.stringify(run));
    else localStorage.removeItem(KEY);
    session = undefined;
  } catch {
    session = run;
  }
}

// Replaces any saved run with this new one.
export function createRun(seed, unscored, hero) {
  const s = unscored ? practice(seed) : start(seed, undefined, hero);
  s.id = randomSeed();
  s.moves = [];
  saveRun(s);
  return s;
}

// Rebuilds the saved run by replaying its moves. Returns nothing if there is none to resume.
export function openRun() {
  const saved = read();
  if (!saved) return;
  try {
    const hero = heroes.find((h) => h.id === saved.hero);
    // A hidden Adventure run stays stored until a new run replaces it.
    if (saved.hero && !(ADVENTURE && hero?.playable)) return;
    const s = replay(
      saved.practice ? practice(saved.seed) : start(saved.seed, undefined, hero),
      saved.moves,
    );
    if (s.done || fingerprint(s) !== saved.cards) return;
    s.id = saved.id;
    s.moves = [...saved.moves];
    return s;
  } catch {
    // The saved run is damaged.
  }
}

// Call after each move, or without one after an undo. A finished run is removed.
export function saveRun(s, move) {
  if (move) s.moves.push(move);
  write(
    s.done
      ? null
      : {
          id: s.id,
          seed: s.seed,
          practice: !!s.practiceMoves,
          hero: s.hero?.id,
          moves: movesOf(s),
          cards: fingerprint(s),
        },
  );
}

// False when another tab has played on, finished or replaced this run.
export function isCurrentRun(s) {
  const saved = read();
  return saved ? saved.id === s.id && saved.moves?.length === movesOf(s).length : !!s.done;
}

export const runName = (s) => (s.practiceMoves ? 'Practice' : s.hero ? 'Adventure' : 'Classic');
