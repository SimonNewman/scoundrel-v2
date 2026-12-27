// Every mp3 in assets/sound/<folder>/; one is picked at random per play.
const clips = {};
for (const [path, url] of Object.entries(
  import.meta.glob('../assets/sound/*/*.mp3', { eager: true, import: 'default' }),
))
  (clips[path.split('/').at(-2)] ??= []).push(url);
const folder = {
  deal: 'new',
  avoid: 'avoid',
  monster: 'punch',
  strike: 'attack',
  potion: 'potion',
  weapon: 'equip',
  joker: 'equip',
  waste: 'card',
  won: 'win',
  click: 'button',
};

// Music: one playlist per screen. Sharing an array keeps the track playing between screens.
const tracks = import.meta.glob('../assets/music/*.mp3', { eager: true, import: 'default' });
const town = ['Goodhaven'];
const playlists = {
  home: town,
  won: town,
  play: Object.assign(['The_Undercroft', 'Ravaged_Lands', 'The_Last_Watcher'], { i: 0 }),
};
const MUSIC_VOLUME = 0.35;
let current, list;

function fade(a, to, done) {
  clearInterval(a.fader);
  a.fader = setInterval(() => {
    if (Math.abs(to - a.volume) <= 0.01) {
      a.volume = to;
      clearInterval(a.fader);
      done?.();
    } else a.volume += Math.sign(to - a.volume) * 0.01;
  }, 40);
}
const resume = (a) => a.play().then(() => fade(a, MUSIC_VOLUME), () => {});

function playTrack() {
  const name = list[(list.i ?? 0) % list.length];
  const a = new Audio(Object.entries(tracks).find(([path]) => path.includes(name))[1]);
  a.title = name;
  a.volume = 0;
  a.loop = list.length === 1;
  a.onended = () => {
    list.i++;
    if (current === a) playTrack();
  };
  current = a;
  if (!muted) resume(a);
}

export function music(screen) {
  if (playlists[screen] === list) return;
  list = playlists[screen];
  if (current) {
    const old = current;
    fade(old, 0, () => old.pause());
  }
  playTrack();
}

// Browsers block audio until the first click or key press, so retry then.
for (const type of ['pointerdown', 'keydown'])
  document.addEventListener(type, () => !muted && current?.paused && resume(current), true);

// Remembers the sound setting between visits.
const MUTED = 'scoundrel.muted';
function readMuted() {
  try {
    return localStorage.getItem(MUTED) === 'true';
  } catch {
    return false;
  }
}

let audioContext,
  muted = readMuted();
function sound(key) {
  if (muted) return;
  const urls = clips[folder[key]];
  if (urls) {
    new Audio(urls[Math.floor(Math.random() * urls.length)]).play().catch(() => {});
    return;
  }
  // No recording for this event (e.g. 'lost'): fall back to the synth.
  try {
    const ctx = (audioContext ??= new (window.AudioContext || window.webkitAudioContext)());
    if (ctx.state === 'suspended') ctx.resume();
    const t = ctx.currentTime;
    function play(node, at, duration, volume) {
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, t + at);
      gain.gain.exponentialRampToValueAtTime(volume, t + at + 0.009);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + at + duration);
      node.connect(gain);
      gain.connect(ctx.destination);
    }
    function tone(type, f0, f1, d, vol, at = 0) {
      const n = ctx.createOscillator();
      n.type = type;
      n.frequency.setValueAtTime(f0, t + at);
      n.frequency.exponentialRampToValueAtTime(f1, t + at + d);
      play(n, at, d, vol);
      n.start(t + at);
      n.stop(t + at + d + 0.01);
    }
    function noise(hz, d, vol, at = 0) {
      const b = ctx.createBuffer(1, Math.floor(d * ctx.sampleRate), ctx.sampleRate);
      const data = b.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
      const n = ctx.createBufferSource();
      n.buffer = b;
      const f = ctx.createBiquadFilter();
      f.type = 'bandpass';
      f.frequency.value = hz;
      n.connect(f);
      play(f, at, d, vol);
      n.start(t + at);
    }
    switch (key) {
      case 'deal':
        for (let k = 0; k < 4; k++) {
          noise(2300, 0.11, 0.12, k * 0.066);
          tone('triangle', 270, 120, 0.15, 0.09, k * 0.066);
        }
        break;
      case 'avoid':
        noise(730, 0.39, 0.18);
        tone('triangle', 400, 64, 0.36, 0.1);
        break;
      case 'monster':
      case 'strike':
        noise(key === 'strike' ? 3300 : 750, 0.23, 0.22);
        if (key === 'strike') tone('triangle', 1320, 700, 0.22, 0.075);
        noise(220, 0.35, 0.4, 0.07);
        tone('triangle', 152, 37, 0.39, 0.33, 0.07);
        break;
      case 'potion':
        [360, 480, 720, 960].forEach((v, i) =>
          tone('sine', v * 0.68, v * 1.1, 0.19, 0.14, i * 0.078),
        );
        tone('sine', 1440, 1440, 0.45, 0.05, 0.3);
        break;
      case 'weapon':
        noise(6700, 0.32, 0.13);
        tone('triangle', 740, 1180, 0.23, 0.08);
        [880, 1320, 1760].forEach((f, i) => tone('sine', f, f - 4, 0.5, 0.08, i * 0.055));
        break;
      case 'won':
      case 'lost':
        (key === 'won' ? [392, 494, 587, 784] : [311, 262, 196, 130]).forEach((f, i) => {
          tone('triangle', f, f, 0.75, 0.18, i * 0.17);
          tone('sine', f / 2, f / 2, 0.9, 0.13, i * 0.17);
        });
        break;
      default:
        tone('triangle', 500, 270, 0.1, 0.1);
        noise(1300, 0.075, 0.07);
    }
  } catch (e) {
    /* Browsers without Web Audio can still play. */
  }
}

export function toggleMute() {
  muted = !muted;
  try {
    localStorage.setItem(MUTED, muted);
  } catch {
    // Storage can be blocked. The setting still applies to this visit.
  }
  const a = current;
  if (a) muted ? fade(a, 0, () => a.pause()) : resume(a);
  if (!muted) sound('click');
}

export { sound, muted };
