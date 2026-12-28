// Project the visible floor and walls as three planes meeting the back wall.
// At their far edges the perspective divisor is exactly 1, keeping the
// stairs attached to the doorway. Toward the viewer it decreases with depth.
export function passage(picture, duration) {
  const shell = document.createElement('div');
  shell.className = 'dungeon passage';
  picture.before(shell);
  shell.append(picture);
  const image = picture.querySelector('img');
  const { width, height } = image.getBoundingClientRect();
  const tall = height > width;
  const origin = getComputedStyle(picture).transformOrigin;
  const horizon = parseFloat(origin.split(' ')[1]);
  const wall = 27;
  const stairs = tall ? 61 : 78;
  const depth = 0.38;
  const animations = [];

  function plane(outline, dx, dy, far) {
    const layer = new Image();
    layer.src = image.currentSrc || image.src;
    layer.alt = '';
    layer.style.clipPath = 'polygon(' + outline + ')';
    layer.style.transformOrigin = origin;
    shell.append(layer);
    // x and y are relative to the vanishing point. The last column
    // divides both coordinates by 1 + far - dx*x - dy*y.
    const projection = `matrix3d(1,0,0,${-dx}, 0,1,0,${-dy}, 0,0,1,0, 0,0,0,${1 + far})`;
    animations.push(layer.animate([{ transform: 'none' }, { transform: projection }], {
      duration: duration * 0.52, easing: 'ease-in', fill: 'forwards',
    }));
  }

  const slope = depth / (width * wall / 100);
  const far = slope * width * (0.5 - wall / 100);
  plane(`0 0, ${wall}% 0, ${wall}% ${stairs}%, 0 100%`, -slope, 0, far);
  plane(`100% 0, ${100-wall}% 0, ${100-wall}% ${stairs}%, 100% 100%`, slope, 0, far);
  const floor = depth / (height * (1 - stairs / 100));
  plane(`0 100%, ${wall}% ${stairs}%, ${100-wall}% ${stairs}%, 100% 100%`,
    0, floor, floor * (height * stairs / 100 - horizon));
  return { shell, animations };
}
