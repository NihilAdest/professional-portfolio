/*
 * Ambient decorative motion (requirements.md FR-20; architecture.md section 23.14).
 *
 * Twilight: a shared night-sky layer on every page (static faint stars, a few twinkling stars, an
 * occasional shooting star). Sunset: the tree beside the Home experience highlights sways (pure CSS, motion.css) and,
 * now and then, a single leaf drifts down from a branch.
 *
 * - Decorative only: everything created here is aria-hidden, ignores the pointer, and is placed
 *   behind content. Nothing is read from or written to page content.
 * - Runs only under prefers-reduced-motion: no-preference. Under reduce, the static sky is still
 *   drawn (an attractive still version), but nothing twinkles, falls or sways.
 * - Pauses whenever the visitor presses the Pause background animation button (all pages), when
 *   the tab is hidden, when the relevant theme is not active (its layer is display: none), and
 *   for the tree, when it is off screen. The pause choice is not stored: only the theme may
 *   be stored (requirements.md NFR-13), so it applies to the current page view.
 * - Elements are created with createElement/createElementNS and styled with classes and CSSOM
 *   custom properties only (allowed by the CSP; no style attribute is ever written); transient effects use the Web Animations API and are
 *   removed when they finish. At most one shooting star and one leaf exist at a time.
 */

const SVG_NS = 'http://www.w3.org/2000/svg';
const TWINKLE_COUNT = 18;
const STAR_COLORS = [
  ['#E8F0FF', 'rgb(232 240 255 / 0.35)'],
  ['#CFE0F5', 'rgb(207 224 245 / 0.32)'],
  ['#BFD9E6', 'rgb(191 217 230 / 0.3)'],
  ['#B4D6D8', 'rgb(180 214 216 / 0.3)'],
];
const LEAF_PATH = 'M5 0.5C8.6 2.4 9.6 6.2 5.4 9.6L5 9.4 4.6 9.6C0.4 6.2 1.4 2.4 5 0.5Z';

const random = (min, max) => min + Math.random() * (max - min);
const pick = (items) => items[Math.floor(Math.random() * items.length)];

function isShown(element) {
  return element.isConnected && window.getComputedStyle(element).display !== 'none';
}

export function initAmbient() {
  const root = document.documentElement;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const toggle = document.querySelector('[data-component="ambient-toggle"]');
  const running = new Set(); // Web Animations in flight (shooting star, leaf).
  let paused = false;

  // ---- Shared Twilight sky ----
  const layer = document.createElement('div');
  layer.className = 'ambient';
  layer.setAttribute('aria-hidden', 'true');
  const sky = document.createElement('div');
  sky.className = 'ambient-sky';
  layer.append(sky);
  for (let i = 0; i < TWINKLE_COUNT; i += 1) {
    const star = document.createElement('span');
    star.className = 'star';
    const [color, glow] = pick(STAR_COLORS);
    const props = {
      '--star-size': `${random(1.4, 2.8).toFixed(1)}px`,
      '--star-color': color,
      '--star-glow': glow,
      '--star-low': random(0.12, 0.3).toFixed(2),
      '--star-high': random(0.55, 0.95).toFixed(2),
      '--twinkle-duration': `${random(2.8, 7.5).toFixed(2)}s`,
      '--twinkle-delay': `${(-random(0, 7)).toFixed(2)}s`,
    };
    for (const [name, value] of Object.entries(props)) {
      star.style.setProperty(name, value);
    }
    // Spread across the sky below the header band (see .star in visuals.css).
    star.style.setProperty('--star-y', `${random(2, 92).toFixed(1)}%`);
    star.style.setProperty('--star-x', `${random(1, 99).toFixed(1)}%`);
    layer.append(star);
  }
  document.body.prepend(layer);

  // ---- Sunset tree ----
  const tree = document.querySelector('[data-sunset-tree]');
  const treeOrigins = tree
    ? (tree.dataset.leafOrigins || '')
        .split(';')
        .map((pair) => pair.split(',').map(Number))
        .filter((pair) => pair.length === 2 && pair.every(Number.isFinite))
    : [];
  let treeOnScreen = true;
  if (tree && 'IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      treeOnScreen = entries[entries.length - 1].isIntersecting;
      tree.classList.toggle('is-offscreen', !treeOnScreen);
    }).observe(tree);
  }

  function motionAllowed() {
    return !paused && !reducedMotion.matches && !document.hidden;
  }

  function track(animation, element) {
    running.add(animation);
    const done = () => {
      running.delete(animation);
      element.remove();
    };
    animation.addEventListener('finish', done);
    animation.addEventListener('cancel', done);
  }

  // ---- Shooting stars: one at a time, at irregular intervals and places ----
  let starTimer = 0;
  function scheduleShootingStar(first = false) {
    window.clearTimeout(starTimer);
    starTimer = window.setTimeout(spawnShootingStar, first ? random(2500, 6000) : random(7000, 16000));
  }

  function spawnShootingStar() {
    if (motionAllowed() && isShown(layer) && typeof Element.prototype.animate === 'function') {
      const streak = document.createElement('span');
      streak.className = 'shooting-star';
      const width = window.innerWidth;
      const height = window.innerHeight;
      const angle = random(18, 34) * (Math.random() < 0.5 ? 1 : -1); // Down-left or down-right.
      const distance = random(220, 420);
      const startX = angle > 0 ? random(width * 0.15, width * 0.85) : random(width * 0.25, width * 0.95);
      streak.style.setProperty('--streak-x', `${Math.round(startX)}px`);
      streak.style.setProperty('--streak-y', `${Math.round(random(height * 0.12, height * 0.5))}px`);
      layer.append(streak);
      const radians = (angle * Math.PI) / 180;
      // The trail points back along its path: rotate so the head leads.
      const rotate = angle > 0 ? 180 - angle : -angle;
      const dx = Math.cos(radians) * distance * (angle > 0 ? -1 : 1);
      const dy = Math.abs(Math.sin(radians) * distance);
      const animation = streak.animate(
        [
          { transform: `translate3d(0, 0, 0) rotate(${rotate}deg) scaleX(0.2)`, opacity: 0 },
          { opacity: 1, offset: 0.18 },
          { transform: `translate3d(${dx * 0.7}px, ${dy * 0.7}px, 0) rotate(${rotate}deg) scaleX(1)`, opacity: 0.85, offset: 0.7 },
          { transform: `translate3d(${dx}px, ${dy}px, 0) rotate(${rotate}deg) scaleX(0.6)`, opacity: 0 },
        ],
        { duration: random(850, 1300), easing: 'cubic-bezier(0.3, 0, 0.5, 1)' },
      );
      track(animation, streak);
    }
    scheduleShootingStar();
  }

  // ---- Drifting leaf: one at a time, from a branch tip, along a curved, swaying path ----
  let leafTimer = 0;
  function scheduleLeaf(first = false) {
    window.clearTimeout(leafTimer);
    leafTimer = window.setTimeout(spawnLeaf, first ? random(3000, 6000) : random(9000, 17000));
  }

  function spawnLeaf() {
    if (
      tree &&
      treeOrigins.length > 0 &&
      treeOnScreen &&
      motionAllowed() &&
      isShown(tree) &&
      typeof Element.prototype.animate === 'function'
    ) {
      const [x, y] = pick(treeOrigins);
      const leaf = document.createElementNS(SVG_NS, 'svg');
      leaf.setAttribute('class', 'drifting-leaf');
      leaf.setAttribute('viewBox', '0 0 10 10');
      leaf.setAttribute('focusable', 'false');
      const path = document.createElementNS(SVG_NS, 'path');
      path.setAttribute('d', LEAF_PATH);
      leaf.append(path);
      leaf.style.setProperty('--leaf-x', `${x}%`);
      leaf.style.setProperty('--leaf-y', `${y}%`);
      tree.append(leaf);
      // A falling leaf rocks from side to side while the breeze carries it left; it fades out
      // before it reaches the ground, so it never visibly resets.
      const drift = random(-70, -30);
      const fall = random(120, 170);
      const swing = random(10, 18);
      const spin = random(-40, 40);
      const steps = 6;
      const frames = [];
      for (let i = 0; i <= steps; i += 1) {
        const t = i / steps;
        const side = i === 0 ? 0 : (i % 2 === 0 ? 1 : -1) * swing * (1 - t * 0.4);
        frames.push({
          transform: `translate3d(${(drift * t + side).toFixed(1)}px, ${(fall * t).toFixed(1)}px, 0) rotate(${(spin + side * 3.2).toFixed(1)}deg)`,
          opacity: i === 0 ? 0 : i === steps ? 0 : i >= steps - 1 ? 0.5 : 0.9,
          easing: 'ease-in-out',
        });
      }
      const animation = leaf.animate(frames, { duration: random(6500, 9000), easing: 'linear' });
      track(animation, leaf);
    }
    scheduleLeaf();
  }

  // ---- Pause control ----
  function setPaused(value) {
    paused = value;
    root.classList.toggle('ambient-paused', paused);
    for (const animation of running) {
      if (paused) {
        animation.pause();
      } else {
        animation.play();
      }
    }
    if (toggle) {
      toggle.setAttribute('aria-pressed', String(paused));
    }
  }

  if (toggle) {
    toggle.addEventListener('click', () => setPaused(!paused));
    toggle.hidden = false;
  }

  reducedMotion.addEventListener('change', (event) => {
    if (event.matches) {
      for (const animation of Array.from(running)) {
        animation.cancel();
      }
    }
  });

  scheduleShootingStar(true);
  scheduleLeaf(true);
}
