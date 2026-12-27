import { $ } from '../dom.js';
import { openPanel, closePanel } from './Dialog.js';
import { readStats } from '../game/stats.js';

export function statistics() {
  const { runs, wins, best, total, slain } = readStats();
  const rows = [
    ['Runs completed', runs],
    ['Victories', runs ? `${wins} (${Math.round((wins / runs) * 100)}%)` : 0],
    ['Best score', best ?? '–'],
    ['Average score', runs ? Math.round(total / runs) : '–'],
    ['Monsters slain', slain],
  ];
  openPanel(
    'Statistics',
    `<dl class="tally">${rows.map(([name, value]) => `<div><dt>${name}</dt><dd>${value}</dd></div>`).join('')}</dl>
    <p class="details">Finished Classic and Daily runs in this browser. Practice and abandoned runs are not counted.</p>
    <button id="statsDone" class="btn">Done</button>`,
  );
  $('statsDone').onclick = closePanel;
}
