const gallery = document.querySelector('.gallery');
const stage = gallery.querySelector('.deal');
const heading = stage.querySelector('header');
const hand = stage.querySelector('.hand');
const enter = stage.querySelector('.play');
const cards = [...stage.querySelectorAll('figure')].map((item) => ({
  flight: item.querySelector('.flight'),
  face: item.querySelector('.face'),
  caption: item.querySelector('figcaption'),
}));

export function ease(value, start, end) {
  const p = Math.min(1, Math.max(0, (value - start) / (end - start)));
  return p * p * (3 - 2 * p);
}

// Measure from each final slot back to the same stack on the carpet.
// Both desktop and phone can then use the same reversible deal.
export function measureDeck(buttonTop) {
  const { offsetWidth: width, offsetHeight: height } = stage;
  cards.forEach((card, index) => {
    const { flight } = card;
    card.x = (width - flight.offsetWidth) / 2 - flight.offsetLeft + (index - 1) * 4;
    card.y = height * .54 - flight.offsetHeight / 2 - flight.offsetTop + (index - 1) * 5;
    flight.style.zIndex = cards.length - index;
  });
  return {
    threshold: gallery.offsetTop,
    length: gallery.querySelector('#deck').offsetTop,
    buttonShift: enter.offsetTop - buttonTop,
    height,
    previous: null,
  };
}

export function deal(deck, progress, active, crossing) {
  if (progress === deck.previous && crossing === deck.crossing) return;
  deck.crossing = crossing;
  deck.previous = progress;
  const raise = ease(progress, 0, .25);
  const fade = 1 - ease(crossing, 0, .24);
  const reveal = ease(progress, .04, .22) * fade;
  stage.style.setProperty('--light', reveal);
  enter.style.visibility = active ? '' : 'hidden';
  stage.inert = !active;
  hand.style.opacity = ease(progress, .01, .12) * fade;
  heading.style.opacity = reveal;
  heading.style.transform = `translateY(${(1 - reveal) * 22}%)`;
  if (crossing && deck.dealt) return;
  deck.dealt = progress === 1;
  cards.forEach(({ flight, face, caption, x, y }, i) => {
    const start = .2 + i * .165;
    const move = ease(progress, start, start + .36);
    const flip = ease(progress, start + .04, start + .32);
    const explain = i === 1 ? ease(progress, .72, .86) : ease(progress, start + .24, start + .44);
    // The first card is on top. Lift each face slightly as it turns over.
    const lift = Math.sin(Math.PI * move);
    const dx = x * (1 - move);
    const dy = y * (1 - move) + deck.height * (.14 * (1 - raise) - .04 * lift);
    const angle = (i - 1) * 4 * (1 - move);
    flight.style.translate = `${dx}px ${dy}px`;
    flight.style.rotate = `${angle}deg`;
    flight.style.scale = .18 + raise * .52 + move * .3 + lift * .1;
    const turn = (i === 0 ? -180 : 180) * (1 - flip);
    face.style.transform = `rotateX(${66 * (1 - raise)}deg) rotateY(${turn}deg)`;
    face.style.setProperty('--shine', 100 * (1 - ease(move, .48, 1)) + '%');
    caption.style.opacity = explain;
    caption.style.transform = `translateY(${(1 - explain) * 20}%)`;
  });
}
