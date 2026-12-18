# Symbiote Theme Transition Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** When light/dark is toggled, the new theme spreads over the old page from the clicked button with a writhing, tendril-shaped edge.

**Architecture:** A pure frame builder produces `polygon()` clip-path keyframes. A runner wraps the theme change in `document.startViewTransition` and animates `::view-transition-new(root)` with those keyframes through WAAPI. `ThemeContext.toggleTheme(originEl)` applies the theme synchronously inside the transition.

**Tech Stack:** React 19, View Transitions API, Web Animations API, Vitest + jsdom.

**Spec:** `docs/superpowers/specs/2026-12-18-symbiote-theme-transition-design.md`

## Global Constraints
- Only AstriOrb colours (the real page snapshots); no Venom face, eyes, logo or colours.
- Total duration about 900 ms.
- Reduced motion, or no `document.startViewTransition`: plain instant swap.
- A rapid second click must still leave the right theme.

## Review Focus
- Rapid double click: the final theme must be the second toggle's result, with no stuck `theme-switching` class. Owned by Tasks 2 and 3.
- `onClick={toggleTheme}` passes a React event, not an element. It must fall back to the viewport centre. Owned by Task 3.
- localStorage blocked: the toggle must still work. Already covered by the existing ThemeContext tests and must stay green.
- Origin near a corner: the last frame must still cover the far corner. Owned by Task 1.
- `transition-colors` must not leave the new snapshot mid-fade. Owned by Task 3 CSS and checked by eye in Task 4.

---

### Task 1: Frame builder
**Files:** Create `src/utils/symbioteTransition.js`; Test `src/utils/__tests__/symbioteTransition.test.js`

**Produces:** `buildSymbioteFrames({ x, y, width, height, seed, frameCount = 28, vertexCount = 96, tendrilCount = 6 }) => string[]` (each `polygon(Xpx Ypx, ...)`)

- [ ] Tests:
  - every frame has `vertexCount` points
  - frame 0 has every point at (x, y)
  - in the last frame every point's distance from (x, y) is at least 1.05 × the distance to the farthest viewport corner, checked for origins (5, 5), (width - 5, 5) and the centre
  - the same seed gives the same frames, and a different seed gives different frames
- [ ] Implement: seeded RNG (mulberry32). Body radius `maxR·t^1.6`. Tendril lead `maxR·√t` blended in by a Gaussian on angular distance per tendril. Two sine wobble terms that fade as t → 1. Last frame forced to `maxR·1.25` with no wobble.
- [ ] Run the tests until they pass.

### Task 2: Runner
**Files:** Modify `src/utils/symbioteTransition.js`; Test same file

**Produces:** `runSymbioteTransition(originEl: Element|null, applyChange: () => void) => void`

- [ ] Tests:
  - with no `startViewTransition`, `applyChange` is called once and synchronously
  - with reduced motion, `applyChange` is called directly and `startViewTransition` is not called
  - with a mocked `startViewTransition`, the callback calls `applyChange`, `documentElement.animate` is called with `pseudoElement: '::view-transition-new(root)'` and duration 900, `theme-switching` is added and then removed after `finished`, and an older transition's `finished` does not remove the class while a newer one is running
- [ ] Implement it.

### Task 3: Wire-up
**Files:** Modify `src/contexts/ThemeContext.jsx`, `src/components/Navbar.jsx`, `src/index.css`; Test `src/contexts/__tests__/ThemeContext.test.jsx`

- [ ] `toggleTheme(originEl?)`: ignore anything that isn't an `Element`. The next theme is computed from `themeRef.current` inside the change callback. The callback applies the class and meta, saves to localStorage, then calls `flushSync(setTheme)`.
- [ ] Navbar: both buttons call `toggleTheme(e.currentTarget)`.
- [ ] CSS:
  - turn off the default `root` view-transition animation
  - put the new snapshot above the old one
  - `html.theme-switching` sets `transition: none !important` on every element and its pseudo-elements
- [ ] Test: two toggles in a row return to the starting theme, and `localStorage.theme` matches.

### Task 4: Verify
- [ ] Watch it in the browser on the dev server, both directions, desktop and mobile. Tune the numbers by eye.
- [ ] Run `npx vitest run`, `npx eslint .` and `npm run build`. All must pass.
