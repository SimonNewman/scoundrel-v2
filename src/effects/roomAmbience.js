// Draw on the artwork's own pixel grid. Coordinates below are in the full
// scene, including the parts cropped off-screen on taller or wider devices.
const { sin, cos, round, floor, PI } = Math;
const cycle = (n) => n - floor(n);

function pixel(ctx, x, y, color, alpha = 1, w = 1, h = 1) {
  ctx.fillStyle = color;
  ctx.globalAlpha = alpha;
  ctx.fillRect(round(x), round(y), w, h);
}

// A few stepped bands of light keep the edges square even at large scales.
function halo(ctx, x, y, r, color, alpha) {
  for (let i = 1; i <= 3; i++) {
    const d = round(r * i / 3);
    pixel(ctx, x - d, y - floor(d / 2), color, alpha, 2 * d + 1, d + 1);
    pixel(ctx, x - floor(d / 2), y - d, color, alpha, d + 1, 2 * d + 1);
  }
}

function glint(ctx, x, y, color, strength) {
  if (strength < 0.05) return;
  const s = round(2 * strength);
  pixel(ctx, x - s, y, color, strength, 2 * s + 1);
  pixel(ctx, x, y - s - 1, color, strength, 1, 2 * s + 3);
  pixel(ctx, x, y, '#fffce7', strength);
}

function sprite(ctx, rows, x, y, color, opacity) {
  rows.forEach((row, j) => {
    for (let k = 0; k < row.length; k++)
      if (row[k] === '#') pixel(ctx, x + k, y + j, color, opacity);
  });
}

const wings = [
  ['#.......#', '##.....##', '.##.#.##.', '..#####..', '....#....'],
  ['.........', '.........', '.##.#.##.', '#.#####.#', '....#....'],
  ['.........', '.........', '....#....', '..#####..', '.##.#.##.', '.#.....#.'],
];

function castle(ctx, t, tall) {
  const { width: w, height: h } = ctx.canvas;
  const moonY = tall ? 100 : 27;
  halo(ctx, w / 2, moonY, 17, '#85dfff', 0.055 + 0.025 * sin(t * 2));
  // Three bats, with staggered wing beats and slightly different flight paths.
  for (let i = 0; i < 3; i++) {
    const p = cycle((t + 1 - i * 0.28) / 9) * 2.2;
    if (p > 1) continue;
    const x = w * (0.18 + 0.64 * p);
    const y = moonY + (tall ? -40 : 27) + sin(PI * p) * (tall ? 31 : -22)
      + 4 * sin(10 * p + i) + i * 5;
    const frame = wings[[0, 1, 2, 1][floor(t * 12 + i) % 4]];
    const opacity = Math.min(1, p * 10, (1 - p) * 10);
    sprite(ctx, frame, x - 4, y, '#090827', opacity);
  }
  for (let i = 0; i < 8; i++) {
    const x = w * (0.31 + cycle(i * 0.618) * 0.38);
    glint(ctx, x, h * (0.10 + cycle(i * 0.37) * 0.18), '#abeaff', sin(t * 2 + i * 4) ** 16);
  }
}

function temple(ctx, t, tall) {
  const { width: w, height: h } = ctx.canvas;
  // Falling leaves turn edge-on and show their lighter undersides.
  for (let i = 0; i < 14; i++) {
    const p = cycle(t / (7 + i % 4) + i * 0.618);
    const turn = sin(t * 3 + i);
    const x = w * (0.06 + cycle(i * 0.31) * 0.88) + sin(p * 12 + i) * 12;
    const y = h * p * 0.93;
    const alpha = Math.min(1, (1 - p) * 6);
    const side = turn > 0 ? 1 : -1;
    pixel(ctx, x, y, '#254a21', alpha, 2, 4);
    if (Math.abs(turn) > 0.35) {
      pixel(ctx, x + side, y - 1, '#7dbd26', alpha, 2, 3);
      pixel(ctx, x - side, y + 1, '#458828', alpha, 2, 2);
    }
    pixel(ctx, x, y, turn > 0 ? '#dae94c' : '#9ace31', alpha, 1, 2);
  }
  for (let i = 0; i < 12; i++) {
    const offset = w * (0.04 + 0.021 * i) + 9 * cos(t + i);
    const x = i % 2 ? w - offset : offset;
    const y = h * (0.12 + cycle(i * 0.38) * 0.68) + 6 * sin(t * 1.4 + i);
    const pulse = (1 + sin(t * 2.5 + i * 7)) / 2;
    halo(ctx, x, y, 4, '#aaff21', pulse * 0.14);
    pixel(ctx, x, y, '#faff88', pulse, 2, 2);
  }
  for (const x of tall ? [50, 166] : [133, 347])
    halo(ctx, x, tall ? 232 : 211, 10, '#37ffdf', 0.06 + sin(t * 2 + x) * 0.04);
}

const runes = [
  ['####', '#..#', '.##.', '#..#', '####'],
  ['..#.', '.#.#', '#..#', '.##.', '.#..'],
  ['#..#', '#.#.', '##..', '#.#.', '#..#'],
  ['####', '...#', '.##.', '#...', '####'],
];

function library(ctx, t, tall) {
  const { width: w } = ctx.canvas;
  const portalY = tall ? 221 : 155;
  for (let i = 0; i < 16; i++) {
    const angle = i * PI / 8 - t * 2;
    const radius = (tall ? 11 : 16) * (1 + 0.25 * sin(angle * 3 + t * 4));
    pixel(ctx, w / 2 + radius * cos(angle), portalY + radius * sin(angle),
      i % 4 ? '#df75ff' : '#fffaff', 0.9 - (i % 4) * 0.2, 2, 2);
  }
  // Echo the carved glyphs above the doorway in rising, fading sparks.
  for (let i = 0; i < 10; i++) {
    const p = cycle(t * 0.16 + i * 0.31);
    const offset = w * (0.03 + (i % 5) * 0.039) + 4 * sin(t + i);
    const x = i % 2 ? w - offset : offset;
    const y = (tall ? 305 : 239) * (1 - p);
    const alpha = sin(p * PI) * 0.85;
    halo(ctx, x, y, 6, '#a017fc', alpha * 0.13);
    sprite(ctx, runes[i % 4], x - 2, y - 2, '#efaaff', alpha);
  }
  const tips = tall ? [[18, 278], [38, 251], [179, 251], [198, 278], [108, 110]]
    : [[13, 133], [77, 138], [403, 138], [467, 133], [240, 22]];
  tips.forEach(([x, y], i) => glint(ctx, x, y, '#f6c1ff', sin(t * 2.5 + i * 2) ** 8));
}

function forge(ctx, t, tall) {
  const { width: w, height: h } = ctx.canvas;
  // Bright slugs of molten metal accelerate down the two falls and break
  // into sparks at the surface. Each pool has an independent rhythm.
  const lip = tall ? 230 : 172;
  const pool = tall ? 260 : 214;
  for (const side of [-1, 1]) {
    const x = w / 2 + side * (tall ? 49 : 117);
    for (let i = 0; i < 9; i++) {
      const p = cycle(t * 1.6 + i * 0.61 + side * 0.1);
      pixel(ctx, x + (i % 5 - 2) * 2, lip + (pool - lip - 5) * p * p,
        i % 2 ? '#ff7300' : '#fff17e', 0.74, 1, 2 + floor(4 * p));
    }
    for (let i = 0; i < 17; i++) {
      const p = cycle(t * 1.3 + i * 0.38 + side * 0.12);
      pixel(ctx, x + cos(i * 7) * 22 * p, pool - (8 + i % 8) * 4 * p * (1 - p),
        i % 3 ? '#ffdb3b' : '#fffac6', 1 - p, 2, 2);
    }
  }
  for (let i = 0; i < 42; i++) {
    const p = cycle(i * 0.618 + t / (3 + i % 4));
    const x = w * (0.5 + (i % 2 ? 1 : -1) * (0.25 + cycle(i * 0.71) * 0.25));
    const y = h * (0.96 - p);
    const drift = 9 * sin(p * 10 + i);
    pixel(ctx, x + drift, y, '#ff4908', 1 - p, 2, 4);
    pixel(ctx, x + drift, y, '#ffdf60', 1 - p * p, 1, 2);
  }
}

function crypt(ctx, t, tall) {
  const { width: w, height: h } = ctx.canvas;
  // Faint blue wisps drift through the shaft of light above the stairs.
  for (let i = 0; i < 6; i++) {
    const p = cycle(t * 0.12 + i * 0.37);
    const x = w * (0.5 + 0.11 * sin(i * 4 + p * 5));
    const y = h * (0.59 - 0.54 * p);
    const pulse = sin(PI * p) ** 2;
    halo(ctx, x, y, 6, '#5afcfe', 0.08 * pulse);
    pixel(ctx, x, y, '#b9ffff', pulse, 2, 2);
    pixel(ctx, x + sin(t * 4 + i), y + 2, '#56f2f8', pulse * 0.7, 1, 3);
  }
  // Stagger low, scalloped banks of mist across the stairs. Wrap off-screen.
  for (let i = 0; i < 18; i++) {
    const p = cycle(i * 0.618 + t * (0.017 + (i % 3) * 0.006));
    const x = (i % 2 ? p : 1 - p) * (w + 120) - 60;
    const y = h * ((tall ? 0.55 : 0.61) + (i % 5) * 0.053) + 3 * sin(t + i);
    for (let j = -10; j <= 10; j++) {
      const density = 1 - Math.abs(j) / 11;
      const rise = round(density * (5 + 3 * sin(t * 0.7 + j * 0.8 + i)));
      pixel(ctx, x + j * 4, y - rise, '#86dbef', 0.055 * density, 8, rise + 4);
      pixel(ctx, x + j * 4, y - round(rise / 3), '#91fcf8', 0.05 * density, 12, 3);
    }
  }
  const candles = tall ? [[37, 217], [179, 217], [34, 253], [167, 264]]
    : [[62, 145], [421, 144], [54, 193], [385, 205], [468, 182]];
  candles.forEach(([x, y], i) => {
    const flicker = sin(i + t * 9) + cos(i * 7 + t * 6);
    halo(ctx, x, y, 7, '#ff9e30', 0.085 + flicker * 0.025);
    pixel(ctx, x, y - round(flicker), '#fff1ac', 0.9, 1, 3);
  });
}

const rooms = [castle, temple, library, forge, crypt];

export function drawRoom(ctx, room, time) {
  const { width, height } = ctx.canvas;
  ctx.clearRect(0, 0, width, height);
  rooms[room](ctx, time, height > width);
}
