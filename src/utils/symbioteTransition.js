/**
 * Symbiote theme transition: the new theme spreads over the old page from the
 * clicked toggle with a writhing, tendril-shaped edge.
 *
 * The browser snapshots the page before and after the theme change (View
 * Transitions API); we reveal the "after" snapshot through an animated
 * clip-path polygon. Every frame has the same number of vertices so the
 * browser can interpolate between them.
 */

const TAU = Math.PI * 2;
export const SYMBIOTE_DURATION = 900; // ms

// Small seeded RNG so each switch gets its own shape, and tests are repeatable.
const mulberry32 = (seed) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const angularDistance = (a, b) => {
  const d = Math.abs(a - b) % TAU;
  return d > Math.PI ? TAU - d : d;
};

/**
 * @returns {string[]} clip-path `polygon()` keyframes, from a point at (x, y)
 * to a shape that covers the whole width x height viewport.
 */
export function buildSymbioteFrames({
  x,
  y,
  width,
  height,
  seed = 1,
  frameCount = 36,
  vertexCount = 180,
  tendrilCount = 7,
}) {
  const rand = mulberry32(seed);
  const farthest = Math.max(
    Math.hypot(x, y),
    Math.hypot(width - x, y),
    Math.hypot(x, height - y),
    Math.hypot(width - x, height - y),
  );
  const fullR = farthest * 1.25;

  // Main tendrils shoot out ahead of the body; thin feelers flicker in between.
  const tendrils = [
    // `curl` bends each tendril sideways the further it reaches, so they snake.
    ...Array.from({ length: tendrilCount }, () => ({
      angle: rand() * TAU,
      spread: 0.055 + rand() * 0.05,
      reach: 0.75 + rand() * 0.25,
      curl: (rand() < 0.5 ? -1 : 1) * (0.25 + rand() * 0.35),
    })),
    ...Array.from({ length: Math.ceil(tendrilCount / 2) }, () => ({
      angle: rand() * TAU,
      spread: 0.03 + rand() * 0.02,
      reach: 0.4 + rand() * 0.3,
      curl: (rand() < 0.5 ? -1 : 1) * (0.3 + rand() * 0.4),
    })),
  ];
  const phase = [rand() * TAU, rand() * TAU, rand() * TAU];

  const frames = [];
  for (let f = 0; f < frameCount; f += 1) {
    const t = f / (frameCount - 1);
    const points = [];
    for (let i = 0; i < vertexCount; i += 1) {
      let a = (i / vertexCount) * TAU;
      let r;
      if (f === 0) {
        r = 0;
      } else if (f === frameCount - 1) {
        r = fullR;
      } else {
        const body = fullR * t ** 1.7;
        const lead = fullR * Math.sqrt(t);
        let pull = 0;
        let bend = 0;
        for (const tendril of tendrils) {
          const d = angularDistance(a, tendril.angle) / tendril.spread;
          // Flat-topped profile: a rope with a blunt, rounded tip instead of a spike.
          pull = Math.max(pull, tendril.reach * Math.exp(-(d ** 4)));
          // A wider, softer zone bends the whole tendril together.
          bend += tendril.curl * Math.exp(-(d * d) / 6);
        }
        r = body + (lead - body) * pull;
        // Snake the tendrils: the sideways offset waves with distance from the origin.
        const reachRatio = r / fullR;
        a += bend * (0.6 * reachRatio + 0.35 * Math.sin(reachRatio * 9 + phase[2] + t * 6)) * (1 - t);
        // Living, rippling edge: strongest mid-spread, settling as it covers.
        const ripple =
          0.6 * Math.sin(a * 5 + phase[0] + t * 9) +
          0.4 * Math.sin(a * 11 - phase[1] - t * 14) +
          0.25 * Math.sin(a * 23 + phase[2] + t * 20);
        r *= 1 + 0.09 * Math.sin(Math.PI * t) * ripple;
      }
      points.push(`${(x + r * Math.cos(a)).toFixed(1)}px ${(y + r * Math.sin(a)).toFixed(1)}px`);
    }
    frames.push(`polygon(${points.join(', ')})`);
  }
  return frames;
}

const prefersReducedMotion = () => {
  try {
    return Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
  } catch {
    return false;
  }
};

// Switches run one after another. Chrome hangs the tab if a new view transition
// starts while a clip-path animation is still running on the previous one's
// ::view-transition-new(root) (reproduced in Chrome 159 without any app code), so
// before each switch the running animation is cancelled and the old transition
// is skipped and allowed to finish.
let queue = Promise.resolve();
let active = null; // { transition, animation }
let waiting = 0; // switches requested but not started yet

const settle = async () => {
  if (!active) return;
  active.animation?.cancel();
  active.transition.skipTransition?.();
  await active.transition.finished.catch(() => {});
};

const startTransition = (applyChange, origin) => {
  const root = document.documentElement;
  const entry = { transition: null, animation: null };
  const done = () => {
    if (active === entry) active = null;
    if (!active && waiting === 0) root.classList.remove('theme-switching');
  };

  try {
    entry.transition = document.startViewTransition(applyChange);
  } catch {
    applyChange();
    done();
    return;
  }
  active = entry;

  entry.transition.ready
    .then(() => {
      if (active !== entry) return;
      entry.animation = root.animate(
        { clipPath: buildSymbioteFrames({ ...origin, seed: Math.floor(Math.random() * 2 ** 31) }) },
        {
          duration: SYMBIOTE_DURATION,
          easing: 'cubic-bezier(0.35, 0, 0.25, 1)',
          pseudoElement: '::view-transition-new(root)',
        },
      );
    })
    .catch(() => {});

  entry.transition.finished.then(done, done);
};

/**
 * Run `applyChange` (which must update the DOM synchronously) inside a
 * symbiote-style view transition that grows out of `originEl`. Falls back to
 * calling it directly for reduced motion or browsers without View Transitions.
 * Returns a promise that resolves once the transition has started.
 */
export function runSymbioteTransition(originEl, applyChange) {
  if (typeof document.startViewTransition !== 'function' || prefersReducedMotion()) {
    applyChange();
    return Promise.resolve();
  }

  const width = window.innerWidth;
  const height = window.innerHeight;
  let x = width / 2;
  let y = height / 2;
  const rect = originEl?.getBoundingClientRect?.();
  if (rect && (rect.width || rect.height)) {
    x = rect.left + rect.width / 2;
    y = rect.top + rect.height / 2;
  }

  document.documentElement.classList.add('theme-switching');
  waiting += 1;
  queue = queue
    .then(settle)
    .then(() => {
      waiting -= 1;
      startTransition(applyChange, { x, y, width, height });
    })
    .catch(() => {});
  return queue;
}
