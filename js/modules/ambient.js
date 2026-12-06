/*
 * Atmospheric motion (requirements.md FR-20 as revised by RC-10; architecture.md section 23.16).
 *
 * One shared ambient layer is created behind all content on every page, so the atmosphere is
 * continuous from the hero to the footer instead of being confined to a section:
 * - Twilight (ambient-night): a static field of faint stars, stars that twinkle on their own
 *   clocks (CSS) and shooting stars that cross large parts of the viewport (here, up to two at a
 *   time, at irregular intervals, so one or two are visible most of the time).
 * - Sunset (ambient-dusk): a static warm wash, flowing contour lines and fine stippling, clouds
 *   and breeze lines that drift left to right (CSS), and distant birds (here): singles, pairs and
 *   small groups at varied heights, speeds and wing beats.
 * In the Home hero:
 * - Twilight: occasional meteor showers (several parallel streaks) in the empty upper-left area.
 * - Sunset: leaves detach from the windswept tree on the far left and travel across the whole
 *   hero, behind the introduction and the profile card and across the sun, and leave past the
 *   right edge of the viewport. The foliage sway, constellation, sun, clouds and breeze are CSS.
 *
 * Rules:
 * - Decorative only: everything created here is aria-hidden, ignores the pointer, and is placed
 *   behind content. Nothing is read from or written to page content.
 * - Runs only under prefers-reduced-motion: no-preference. Under reduce, the static sky and wash
 *   are still drawn (an attractive still version), but nothing is spawned and CSS keeps every
 *   element at rest.
 * - Nothing is spawned while the tab is hidden, while the relevant theme is inactive (its layer is
 *   display: none) or, for the hero effects, while the hero is off screen; the hero's CSS
 *   animations are paused off screen through .is-offscreen. There is no pause control (owner
 *   direction, Iteration 3 addendum) and nothing is stored.
 * - Elements are created with createElement/createElementNS and styled with classes and CSSOM
 *   custom properties only (allowed by the CSP; no style attribute is ever written); transient
 *   effects use the Web Animations API (transform and opacity only) and are removed when they
 *   finish. Hard limits: 2 shooting stars, 1 meteor shower, 2 leaves and 2 bird groups at a time.
 */

const SVG_NS = 'http://www.w3.org/2000/svg';
const TWINKLE_COUNT = 26;
const STAR_COLORS = [
  ['#E8F0FF', 'rgb(232 240 255 / 0.35)'],
  ['#CFE0F5', 'rgb(207 224 245 / 0.32)'],
  ['#BFD9E6', 'rgb(191 217 230 / 0.3)'],
  ['#B4D6D8', 'rgb(180 214 216 / 0.3)'],
  ['#DCEFF7', 'rgb(220 239 247 / 0.3)'],
];
const CLOUD_COUNT = 5;
const BREEZE_COUNT = 8;
const MAX_FLOCKS = 2;
const LEAF_PATH = 'M5 0.5C8.6 2.4 9.6 6.2 5.4 9.6L5 9.4 4.6 9.6C0.4 6.2 1.4 2.4 5 0.5Z';
const LEAF_COLORS = ['#654638', '#4E2F23', '#7A4A34', '#A85F45'];
const MAX_LEAVES = 2;
const SHOOTING_STAR_SLOTS = 2;

const random = (min, max) => min + Math.random() * (max - min);
const randomInt = (min, max) => Math.floor(random(min, max + 1));
const pick = (items) => items[Math.floor(Math.random() * items.length)];

function isShown(element) {
  return Boolean(element) && element.isConnected && window.getComputedStyle(element).display !== 'none';
}

function setProps(element, props) {
  for (const [name, value] of Object.entries(props)) {
    element.style.setProperty(name, value);
  }
}

function span(className) {
  const element = document.createElement('span');
  element.className = className;
  return element;
}

export function initAmbient() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const canAnimate = typeof Element.prototype.animate === 'function';
  const running = new Set(); // Web Animations in flight.

  // ---- Shared layer ----
  const layer = document.createElement('div');
  layer.className = 'ambient';
  layer.setAttribute('aria-hidden', 'true');

  const night = document.createElement('div');
  night.className = 'ambient-night';
  night.append(span('ambient-sky'));
  for (let i = 0; i < TWINKLE_COUNT; i += 1) {
    const star = span('star');
    const [color, glow] = pick(STAR_COLORS);
    // Mostly small and faint; a few brighter ones. Each star has its own period and phase.
    const bright = Math.random() < 0.25;
    setProps(star, {
      '--star-size': `${random(bright ? 2.2 : 1.2, bright ? 3 : 2.2).toFixed(1)}px`,
      '--star-color': color,
      '--star-glow': glow,
      '--star-low': random(0.1, 0.3).toFixed(2),
      '--star-high': random(bright ? 0.75 : 0.45, bright ? 0.98 : 0.75).toFixed(2),
      '--twinkle-duration': `${random(2.6, 9).toFixed(2)}s`,
      '--twinkle-delay': `${(-random(0, 9)).toFixed(2)}s`,
      '--star-y': `${random(1, 97).toFixed(1)}%`,
      '--star-x': `${random(1, 99).toFixed(1)}%`,
    });
    night.append(star);
  }

  const dusk = document.createElement('div');
  dusk.className = 'ambient-dusk';
  dusk.append(span('dusk-wash'), span('dusk-flow'), span('dusk-stipple'));
  for (let i = 1; i <= CLOUD_COUNT; i += 1) {
    dusk.append(span(`cloud cloud-${i}`));
  }
  for (let i = 1; i <= BREEZE_COUNT; i += 1) {
    dusk.append(span(`breeze breeze-${i}`));
  }

  layer.append(night, dusk);
  document.body.prepend(layer);

  // ---- Hero (Home only) ----
  const hero = document.querySelector('.hero');
  const meteorLayer = document.querySelector('[data-hero-meteors]');
  const tree = document.querySelector('[data-hero-tree]');
  const leafLayer = document.querySelector('[data-hero-leaves]');
  const leafOrigins = tree
    ? (tree.dataset.leafOrigins || '')
        .split(';')
        .map((pair) => pair.split(',').map(Number))
        .filter((pair) => pair.length === 2 && pair.every(Number.isFinite))
    : [];
  let heroOnScreen = Boolean(hero);
  if (hero && 'IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      heroOnScreen = entries[entries.length - 1].isIntersecting;
      hero.classList.toggle('is-offscreen', !heroOnScreen);
    }).observe(hero);
  }

  function motionAllowed() {
    return canAnimate && !reducedMotion.matches && !document.hidden;
  }

  function track(animation, element) {
    running.add(animation);
    const done = () => {
      running.delete(animation);
      element.remove();
    };
    animation.addEventListener('finish', done);
    animation.addEventListener('cancel', done);
    return animation;
  }

  // A self-rescheduling task: runs `spawn` after a random delay; `spawn` returns the delay
  // before the next run (shorter when it could not run, so it starts soon after conditions allow).
  function loop(spawn, firstDelay) {
    const next = (delay) => window.setTimeout(() => next(spawn()), delay);
    next(firstDelay);
  }

  // ---- Twilight: shooting stars across large parts of the viewport ----
  function shootingStar() {
    if (!motionAllowed() || !isShown(night)) {
      return random(1500, 3000);
    }
    const width = window.innerWidth;
    const height = window.innerHeight;
    const streak = span('shooting-star');
    const rightward = Math.random() < 0.8; // Mostly down and to the right, like the hero showers.
    const angle = random(14, 36);
    const distance = width * random(0.42, 0.72);
    const startX = rightward ? random(-0.08, 0.5) * width : random(0.5, 1.05) * width;
    setProps(streak, {
      '--streak-x': `${Math.round(startX)}px`,
      '--streak-y': `${Math.round(random(0.1, 0.55) * height)}px`,
      '--streak-length': `${random(11, 20).toFixed(1)}rem`,
    });
    night.append(streak);
    const radians = (angle * Math.PI) / 180;
    const rotate = rightward ? angle : 180 - angle; // The bright head (right end) leads.
    const dx = Math.cos(radians) * distance * (rightward ? 1 : -1);
    const dy = Math.sin(radians) * distance;
    const peak = random(0.7, 0.95);
    const duration = random(2600, 3800);
    track(
      streak.animate(
        [
          { transform: `translate3d(0, 0, 0) rotate(${rotate}deg) scaleX(0.15)`, opacity: 0 },
          { transform: `translate3d(${dx * 0.12}px, ${dy * 0.12}px, 0) rotate(${rotate}deg) scaleX(1)`, opacity: peak, offset: 0.12 },
          { transform: `translate3d(${dx * 0.7}px, ${dy * 0.7}px, 0) rotate(${rotate}deg) scaleX(1)`, opacity: peak * 0.85, offset: 0.7 },
          { transform: `translate3d(${dx}px, ${dy}px, 0) rotate(${rotate}deg) scaleX(0.7)`, opacity: 0 },
        ],
        { duration, easing: 'cubic-bezier(0.35, 0.1, 0.55, 1)' },
      ),
      streak,
    );
    return duration + random(600, 3200);
  }

  // ---- Twilight: occasional meteor showers in the hero ----
  let showerActive = false;
  function meteorShower() {
    if (!meteorLayer || showerActive || !heroOnScreen || !motionAllowed() || !isShown(meteorLayer)) {
      return random(2500, 4000);
    }
    const box = meteorLayer.getBoundingClientRect();
    const count = randomInt(4, 6);
    const angle = random(24, 32); // Parallel streaks, down and to the right.
    const radians = (angle * Math.PI) / 180;
    let delay = 0;
    let pending = count;
    showerActive = true;
    for (let i = 0; i < count; i += 1) {
      const meteor = span('meteor');
      setProps(meteor, {
        '--meteor-x': `${random(4, 66).toFixed(1)}%`,
        '--meteor-y': `${random(0, 48).toFixed(1)}%`,
        '--meteor-length': `${random(5, 9).toFixed(1)}rem`,
      });
      meteorLayer.append(meteor);
      const distance = Math.min(box.width, 900) * random(0.28, 0.42);
      const dx = Math.cos(radians) * distance;
      const dy = Math.sin(radians) * distance;
      const peak = random(0.55, 0.85);
      const animation = meteor.animate(
        [
          { transform: `translate3d(0, 0, 0) rotate(${angle}deg) scaleX(0.2)`, opacity: 0 },
          { opacity: peak, offset: 0.2 },
          { transform: `translate3d(${dx * 0.75}px, ${dy * 0.75}px, 0) rotate(${angle}deg) scaleX(1)`, opacity: peak * 0.8, offset: 0.75 },
          { transform: `translate3d(${dx}px, ${dy}px, 0) rotate(${angle}deg) scaleX(0.6)`, opacity: 0 },
        ],
        { duration: random(1100, 1700), delay, easing: 'cubic-bezier(0.3, 0, 0.6, 1)', fill: 'backwards' },
      );
      track(animation, meteor);
      const settle = () => {
        pending -= 1;
        if (pending === 0) {
          showerActive = false;
        }
      };
      animation.addEventListener('finish', settle);
      animation.addEventListener('cancel', settle);
      delay += random(140, 560);
    }
    return random(11000, 22000);
  }

  // ---- Sunset: leaves from the tree across the whole hero ----
  let leaves = 0;
  function leaf() {
    if (
      !tree ||
      !leafLayer ||
      leafOrigins.length === 0 ||
      leaves >= MAX_LEAVES ||
      !heroOnScreen ||
      !motionAllowed() ||
      !isShown(tree)
    ) {
      return random(2500, 4000);
    }
    const heroBox = leafLayer.getBoundingClientRect();
    const treeBox = tree.getBoundingClientRect();
    const [ox, oy] = pick(leafOrigins);
    const startX = treeBox.left - heroBox.left + (ox / 100) * treeBox.width;
    const startY = treeBox.top - heroBox.top + (oy / 100) * treeBox.height;
    const element = document.createElementNS(SVG_NS, 'svg');
    element.setAttribute('class', 'drifting-leaf');
    element.setAttribute('viewBox', '0 0 10 10');
    element.setAttribute('focusable', 'false');
    const path = document.createElementNS(SVG_NS, 'path');
    path.setAttribute('d', LEAF_PATH);
    element.append(path);
    setProps(element, {
      '--leaf-x': `${Math.round(startX)}px`,
      '--leaf-y': `${Math.round(startY)}px`,
      '--leaf-size': `${random(0.55, 0.85).toFixed(2)}rem`,
      '--leaf-color': pick(LEAF_COLORS),
    });
    leafLayer.append(element);

    // Carried by the breeze to beyond the right edge of the hero (the right edge of the viewport),
    // on a gently curved path that sinks a little, rising and falling with gusts, while the leaf
    // rotates and flutters (its apparent width changes as it turns).
    const travel = heroBox.width - startX + 48;
    const maxDrop = Math.max(0, heroBox.height * 0.9 - startY);
    const drop = Math.min(maxDrop, heroBox.height * random(0.12, 0.4));
    const wave = random(18, 40);
    const waves = random(1.6, 2.6);
    const spin = random(260, 620) * (Math.random() < 0.5 ? 1 : -1);
    const steps = 12;
    const frames = [];
    for (let i = 0; i <= steps; i += 1) {
      const t = i / steps;
      const x = travel * (t * 0.85 + t * t * 0.15);
      const y = drop * t + Math.sin(t * Math.PI * waves) * wave * (0.4 + t * 0.6);
      const flutter = i % 2 === 0 ? 1 : random(0.45, 0.7);
      frames.push({
        transform: `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${(spin * t).toFixed(1)}deg) scale(${flutter.toFixed(2)}, 1)`,
        opacity: i === 0 ? 0 : 0.92,
      });
    }
    const duration = Math.min(22000, Math.max(9000, (travel / random(130, 180)) * 1000));
    leaves += 1;
    const animation = track(element.animate(frames, { duration, easing: 'linear' }), element);
    const settle = () => {
      leaves -= 1;
    };
    animation.addEventListener('finish', settle);
    animation.addEventListener('cancel', settle);
    return random(5000, 11000);
  }

  // ---- Sunset: distant birds across the whole background ----
  // Singles, pairs and small groups (at most four), at different heights and speeds, each bird
  // with its own wing beat; at most two groups at a time, every 7-16 s, always left to right.
  let flocks = 0;
  function flock() {
    if (flocks >= MAX_FLOCKS || !motionAllowed() || !isShown(dusk)) {
      return random(3000, 5000);
    }
    const group = document.createElement('span');
    group.className = 'bird-flock';
    group.style.setProperty('--flock-y', `${random(6, 78).toFixed(1)}%`);
    const roll = Math.random();
    const count = roll < 0.35 ? 1 : roll < 0.7 ? 2 : randomInt(3, 4);
    const size = random(0.6, 0.95);
    for (let i = 0; i < count; i += 1) {
      const bird = span('bird');
      setProps(bird, {
        '--bird-x': `${(i * random(1.1, 1.8) + random(0, 0.5)).toFixed(2)}rem`,
        '--bird-y': `${(Math.abs(i - 1) * random(0.3, 0.9) + random(0, 0.35)).toFixed(2)}rem`,
        '--bird-size': `${(size * random(0.85, 1.12)).toFixed(2)}rem`,
        '--bird-opacity': random(0.5, 0.72).toFixed(2),
        '--flap': `${random(0.32, 0.56).toFixed(2)}s`,
        '--flap-delay': `${(-random(0, 0.5)).toFixed(2)}s`,
        '--flap-depth': random(0.28, 0.5).toFixed(2),
      });
      group.append(bird);
    }
    dusk.append(group);
    const width = window.innerWidth;
    const rise = random(-70, 40);
    flocks += 1;
    const animation = track(
      group.animate(
        [
          { transform: 'translate3d(-7rem, 0, 0)', opacity: 0 },
          { transform: `translate3d(${width * 0.2}px, ${rise * 0.3}px, 0)`, opacity: 1, offset: 0.2 },
          { transform: `translate3d(${width * 0.6}px, ${rise * 0.85}px, 0)`, opacity: 1, offset: 0.6 },
          { transform: `translate3d(${width + 32}px, ${rise}px, 0)`, opacity: 1 },
        ],
        { duration: random(14000, 30000), easing: 'linear' },
      ),
      group,
    );
    const settle = () => {
      flocks -= 1;
    };
    animation.addEventListener('finish', settle);
    animation.addEventListener('cancel', settle);
    return random(7000, 16000);
  }

  reducedMotion.addEventListener('change', (event) => {
    if (event.matches) {
      for (const animation of Array.from(running)) {
        animation.cancel();
      }
    }
  });

  for (let slot = 0; slot < SHOOTING_STAR_SLOTS; slot += 1) {
    loop(shootingStar, random(600, 2500) + slot * 1800);
  }
  loop(meteorShower, random(2500, 5000));
  loop(leaf, random(1500, 3500));
  loop(flock, random(2000, 5000));
}
