import { $ } from '../dom.js';
import { sound } from '../effects/audio.js';
import { icon } from '../components/Icon.js';

$('panel').addEventListener('click', (e) => {
  if (e.target === $('panel')) closePanel();
});
$('panel').addEventListener('cancel', (e) => {
  e.preventDefault();
  closePanel();
});
function openPanel(title, body, kind = '') {
  sound('click');
  const d = $('panel');
  d.innerHTML = `<div class="window frame ${kind}">
    <h2 id="panelTitle">${title}</h2>
    <button class="square" id="close" aria-label="Close">${icon('close')}</button>${body}</div>`;
  $('close').onclick = closePanel;
  if (!d.open) d.showModal();
}

function closePanel() {
  if ($('panel').open) $('panel').close();
}

export { openPanel, closePanel };
