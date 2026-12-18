import { describe, it, expect, vi, afterEach } from 'vitest';
import { buildSymbioteFrames, runSymbioteTransition } from '../symbioteTransition';

const parse = (frame) =>
  frame
    .replace(/^polygon\(|\)$/g, '')
    .split(',')
    .map((pair) => pair.trim().split(/\s+/).map((v) => parseFloat(v)));

const W = 1280;
const H = 800;

describe('buildSymbioteFrames', () => {
  it('gives every frame the same number of points', () => {
    const frames = buildSymbioteFrames({ x: 100, y: 40, width: W, height: H, seed: 7, vertexCount: 96 });
    expect(frames.length).toBeGreaterThan(10);
    frames.forEach((frame) => expect(parse(frame)).toHaveLength(96));
  });

  it('starts as a point at the origin', () => {
    const [first] = buildSymbioteFrames({ x: 100, y: 40, width: W, height: H, seed: 7 });
    parse(first).forEach(([px, py]) => {
      expect(px).toBeCloseTo(100, 0);
      expect(py).toBeCloseTo(40, 0);
    });
  });

  it.each([
    [5, 5],
    [W - 5, 5],
    [W / 2, H / 2],
  ])('ends covering the farthest corner from origin (%d, %d)', (x, y) => {
    const frames = buildSymbioteFrames({ x, y, width: W, height: H, seed: 3 });
    const farthest = Math.max(
      Math.hypot(x, y),
      Math.hypot(W - x, y),
      Math.hypot(x, H - y),
      Math.hypot(W - x, H - y),
    );
    parse(frames[frames.length - 1]).forEach(([px, py]) => {
      expect(Math.hypot(px - x, py - y)).toBeGreaterThanOrEqual(farthest * 1.05);
    });
  });

  it('is repeatable per seed and differs between seeds', () => {
    const opts = { x: 300, y: 30, width: W, height: H };
    const a = buildSymbioteFrames({ ...opts, seed: 11 });
    const b = buildSymbioteFrames({ ...opts, seed: 11 });
    const c = buildSymbioteFrames({ ...opts, seed: 12 });
    expect(a).toEqual(b);
    expect(a[10]).not.toEqual(c[10]);
  });
});

describe('runSymbioteTransition', () => {
  afterEach(() => {
    delete document.startViewTransition;
    document.documentElement.classList.remove('theme-switching');
    vi.restoreAllMocks();
  });

  it('applies the change directly when View Transitions are unsupported', () => {
    const apply = vi.fn();
    runSymbioteTransition(null, apply);
    expect(apply).toHaveBeenCalledTimes(1);
  });

  it('skips the animation for reduced motion', () => {
    const apply = vi.fn();
    document.startViewTransition = vi.fn();
    vi.spyOn(window, 'matchMedia').mockImplementation((q) => ({
      matches: q.includes('prefers-reduced-motion'),
      media: q,
      addEventListener() {},
      removeEventListener() {},
    }));
    runSymbioteTransition(null, apply);
    expect(apply).toHaveBeenCalledTimes(1);
    expect(document.startViewTransition).not.toHaveBeenCalled();
  });

  const tick = () => new Promise((r) => setTimeout(r));

  const mockViewTransitions = (events) => {
    const transitions = [];
    document.startViewTransition = vi.fn((cb) => {
      events.push(`start${transitions.length}`);
      cb();
      let finish;
      const t = {
        ready: Promise.resolve(),
        finished: new Promise((r) => {
          finish = r;
        }),
      };
      t.finish = finish;
      const index = transitions.length;
      t.skipTransition = vi.fn(() => {
        events.push(`skip${index}`);
        finish();
      });
      transitions.push(t);
      return t;
    });
    return transitions;
  };

  it('animates the new snapshot from the clicked button', async () => {
    const root = document.documentElement;
    root.animate = vi.fn(() => ({ cancel: vi.fn() }));
    const transitions = mockViewTransitions([]);
    const apply = vi.fn();

    await runSymbioteTransition(null, apply);
    await tick();
    expect(apply).toHaveBeenCalledTimes(1);
    expect(root.classList.contains('theme-switching')).toBe(true);
    const [keyframes, options] = root.animate.mock.calls[0];
    expect(keyframes.clipPath.length).toBeGreaterThan(10);
    expect(options).toMatchObject({ pseudoElement: '::view-transition-new(root)', duration: 900 });

    transitions[0].finish();
    await tick();
    expect(root.classList.contains('theme-switching')).toBe(false);
    delete root.animate;
  });

  it('cancels the running animation and ends the old transition before starting the next', async () => {
    // Chrome hangs if a view transition starts while the previous one's clip-path
    // animation is still running.
    const root = document.documentElement;
    const events = [];
    const animations = [];
    root.animate = vi.fn(() => {
      const index = animations.length;
      const anim = { cancel: vi.fn(() => events.push(`cancel${index}`)) };
      animations.push(anim);
      return anim;
    });
    const transitions = mockViewTransitions(events);
    const apply = vi.fn();

    runSymbioteTransition(null, apply);
    await tick();
    runSymbioteTransition(null, apply);
    runSymbioteTransition(null, apply);
    await tick();
    await tick();

    expect(apply).toHaveBeenCalledTimes(3);
    expect(events.slice(0, 4)).toEqual(['start0', 'cancel0', 'skip0', 'start1']);
    expect(events.indexOf('start2')).toBeGreaterThan(events.indexOf('skip1'));
    expect(root.classList.contains('theme-switching')).toBe(true);

    transitions[2].finish();
    await tick();
    expect(root.classList.contains('theme-switching')).toBe(false);
    delete root.animate;
  });
});
