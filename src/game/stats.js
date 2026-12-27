// Pages on github.io share one origin, so the key names the game.
const KEY = 'scoundrel.classic.stats';

export function readStats() {
  let saved;
  try {
    saved = JSON.parse(localStorage.getItem(KEY));
  } catch {
    // Storage can be blocked or hold invalid JSON.
  }
  const count = (name) => (Number.isInteger(saved?.[name]) ? saved[name] : 0);
  const runs = count('runs');
  return {
    runs,
    wins: count('wins'),
    slain: count('slain'),
    total: count('total'),
    best: runs ? count('best') : null,
  };
}

// Call once per finished Classic run. Returns false if the browser refuses to save.
export function recordRun({ done, slain, score }) {
  const s = readStats();
  try {
    localStorage.setItem(
      KEY,
      JSON.stringify({
        runs: s.runs + 1,
        wins: s.wins + (done === 'won'),
        slain: s.slain + slain,
        total: s.total + score,
        best: s.best === null ? score : Math.max(s.best, score),
      }),
    );
    return true;
  } catch {
    return false;
  }
}
