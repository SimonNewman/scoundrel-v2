// WebGL empties its buffer once a frame is shown, so read it straight after the
// game draws. Resolves to null when nothing is drawing.
export const sceneFrame = (page) => page.evaluate(() => new Promise((done) => {
  let tries = 6;
  requestAnimationFrame(function read() {
    const copy = document.createElement('canvas');
    copy.width = copy.height = 160;
    const ctx = copy.getContext('2d');
    ctx.drawImage(document.getElementById('scene'), 0, 0, 160, 160);
    const { data } = ctx.getImageData(0, 0, 160, 160);
    if (data.some((value, i) => i % 4 < 3 && value)) done(copy.toDataURL());
    // Queue behind the game's own callback for the next frame.
    else if (--tries) setTimeout(() => requestAnimationFrame(read));
    else done(null);
  });
}));
