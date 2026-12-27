import { $ } from '../dom.js';
import { openPanel } from './Dialog.js';
import { today, dailySeed, dailyNumber, readDaily, streak, squares, shareText } from '../game/daily.js';

export function showDaily(actions, date = today(), month = date.slice(0, 7)) {
  const days = readDaily();
  const entry = days[date];
  const done = entry && !entry.moves;
  const wins = streak(date);
  openPanel(
    `Daily Dungeon #${dailyNumber(date)}`,
    `<div class="details">${
      done
        ? `<p><b>${entry.won ? 'Dungeon cleared' : `Fell in room ${entry.rooms.length}`} · Score ${entry.score}</b></p>
          <p class="squares" aria-hidden="true">${squares(entry.rooms)}</p>
          <p>Each square is a room. Green lost no health, orange up to 7, red 8 or more.</p>`
        : `<p>${entry ? 'Your scored attempt is waiting where you left it.' : 'Everyone gets the same dungeon today. Your first attempt is the one that scores.'}</p>`
    }
      <p>Win streak: <b>${wins} day${wins === 1 ? '' : 's'}</b></p></div>
    <div class="guide-actions">${
      done
        ? '<button id="shareDaily" class="btn ruby">Copy Result</button><button id="practiceDaily" class="btn">Practice It</button>'
        : `<button id="playDaily" class="btn ruby">${entry ? 'Resume' : 'Play'}</button>`
    }</div>
    ${calendar(days, month)}`,
    'daily',
  );
  if (done) {
    $('shareDaily').onclick = () => copy(shareText(date));
    $('practiceDaily').onclick = () => actions.start(dailySeed(date), true);
  } else $('playDaily').onclick = () => actions.daily(date);
  for (const [id, step] of [['prevMonth', -1], ['nextMonth', 1]])
    $(id).onclick = () => {
      showDaily(actions, date, shift(month, step));
      ($(id).disabled ? $('close') : $(id)).focus();
    };
}

async function copy(text) {
  const button = $('shareDaily');
  try {
    await navigator.clipboard.writeText(text);
    button.textContent = 'Copied';
  } catch {
    // Local pages may not have clipboard permissions.
    if (!button.isConnected) return;
    const box = document.createElement('textarea');
    box.id = 'manualShare';
    box.readOnly = true;
    box.rows = 6;
    box.setAttribute('aria-label', 'Daily result to copy');
    box.value = text;
    button.parentElement.replaceWith(box);
    box.focus();
    box.select();
  }
}

function shift(month, step) {
  const [year, m] = month.split('-').map(Number);
  return new Date(Date.UTC(year, m - 1 + step)).toISOString().slice(0, 7);
}

function calendar(days, month) {
  const first = new Date(month + '-01');
  const length = new Date(Date.parse(shift(month, 1) + '-01') - 864e5).getUTCDate();
  const cells = Array((first.getUTCDay() + 6) % 7).fill('<td></td>');
  for (let day = 1; day <= length; day++) {
    const date = `${month}-${String(day).padStart(2, '0')}`;
    const r = days[date];
    cells.push(
      `<td class="${r ? (r.moves ? '' : r.won ? 'won' : 'lost') : ''}"${date === today() ? ' aria-current="date"' : ''}>${day}<small>${r ? (r.moves ? 'Open' : r.score) : ''}</small></td>`,
    );
  }
  const weeks = [];
  while (cells.length) weeks.push(`<tr>${cells.splice(0, 7).join('')}</tr>`);
  const oldest = Object.keys(days).sort()[0]?.slice(0, 7) ?? month;
  const title = first.toLocaleDateString('en', { month: 'long', year: 'numeric', timeZone: 'UTC' });
  return `<div class="month"><button id="prevMonth" class="link" aria-label="Previous month"${month <= oldest ? ' disabled' : ''}>&lt;</button>
    <h3 id="monthName">${title}</h3>
    <button id="nextMonth" class="link" aria-label="Next month"${month >= today().slice(0, 7) ? ' disabled' : ''}>&gt;</button></div>
    <table class="calendar" aria-labelledby="monthName"><thead><tr>${['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => `<th scope="col">${d}</th>`).join('')}</tr></thead>
    <tbody>${weeks.join('')}</tbody></table>`;
}
