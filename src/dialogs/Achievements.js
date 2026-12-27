import { $ } from '../dom.js';
import { openPanel, closePanel } from './Dialog.js';
import { icon } from '../components/Icon.js';
import { achievements, readUnlocked } from '../game/achievements.js';

export function showAchievements(fresh = []) {
  const unlocked = readUnlocked();
  const rows = achievements.map(({ id, name, text }) => {
    const status = fresh.includes(id) ? 'New' : unlocked.has(id) ? 'Unlocked' : 'Locked';
    return `<li class="row ${status.toLowerCase()}">${icon('crown')}<div><h3>${name}</h3><p>${text}</p><small>${status}</small></div></li>`;
  });
  openPanel(
    'Achievements',
    `<p class="details">${achievements.filter((a) => unlocked.has(a.id)).length} of ${achievements.length} unlocked in Classic</p>
    <ul class="page trophies">${rows.join('')}</ul>
    <button id="trophiesDone" class="btn">Done</button>`,
    'guide',
  );
  $('trophiesDone').onclick = closePanel;
}
