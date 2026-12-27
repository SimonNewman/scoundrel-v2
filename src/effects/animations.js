const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const motion = () => !reduced.matches;
const frames = (el, steps, ms, options = {}) => {
  const a = el.animate(steps, { duration: motion() ? ms : 1, easing: 'ease-out', ...options });
  return a.finished.catch(() => {});
};
const sleep = (ms) => new Promise((res) => setTimeout(res, motion() ? ms : 10));
function floatText(box, words, color) {
  const el = document.createElement('div');
  el.className = 'float';
  el.textContent = words;
  el.style.cssText = `left:${box.x + box.width / 2}px;top:${box.y + 0.43 * box.height}px;color:${color}`;
  document.body.append(el);
  frames(
    el,
    [
      { opacity: 0, transform: 'scale(.55)' },
      { opacity: 1, transform: 'translateY(-22rem) scale(1.12)', offset: 0.18 },
      { opacity: 1, transform: 'translateY(-57rem)', offset: 0.68 },
      { opacity: 0, transform: 'translateY(-90rem)' },
    ],
    980,
  ).then(() => el.remove());
}

export { motion, reduced, frames, sleep, floatText };
