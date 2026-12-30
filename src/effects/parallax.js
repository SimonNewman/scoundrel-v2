// The camera path between two rooms, without any drawing. Positions and sizes
// are fractions of the scene, and progress runs from 0 to 1.
export const WALK_MS = 900;
const WALL = 0.27;
const DEPTH = 0.38;
const clamp = (n) => Math.min(1, Math.max(0, n));
const mix = (a, b, t) => a + (b - a) * t;

// The floor and side walls meet the back wall where this divisor is 1. It falls
// towards the viewer, so those parts of the picture rush past first.
export function perspective(x, y, tall, progress) {
  const stairs = tall ? 0.61 : 0.78;
  const nearest = Math.max(0, (WALL - x) / WALL, (x - 1 + WALL) / WALL, (y - stairs) / (1 - stairs));
  return 1 - progress * DEPTH * nearest;
}

// progress, scale, opacity, then the doorway's top inset, side inset and corner radius
const entering = [
  [0, 0.36, 0, 0.2, 0.3, 0.5],
  [0.26, 0.36, 0, 0.2, 0.3, 0.5],
  [0.53, 0.62, 0.85, 0.07, 0.14, 0.42],
  [0.74, 0.9, 1, 0, 0, 0.09],
  [1, 1, 1, 0, 0, 0],
];

export function walkPose(progress) {
  const p = clamp(progress);
  const near = clamp((p - 0.46) / 0.28);
  const k = Math.max(1, entering.findIndex(([at]) => at >= p));
  const [a, b] = [entering[k - 1], entering[k]];
  let t = (p - a[0]) / (b[0] - a[0]);
  if (k === entering.length - 1) t = 1 - (1 - t) ** 2;
  const [, scale, alpha, top, side, round] = a.map((from, i) => mix(from, b[i], t));
  return {
    leaving: { scale: 1 + clamp(p / 0.46) ** 2.4 + 1.8 * near, alpha: 1 - near, lean: clamp(p / 0.52) ** 2 },
    entering: { scale, alpha, top, side, round },
    effects: clamp((p - 0.79) / 0.21),
  };
}
