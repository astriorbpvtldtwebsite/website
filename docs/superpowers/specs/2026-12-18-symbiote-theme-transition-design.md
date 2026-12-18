# Symbiote theme transition: design

**Date:** 2026-12-18 · **Size:** small change

## Intent
When a visitor switches light/dark, the new theme should spread over the old page like a
symbiote taking over its host: organic, alive, crawling out from the toggle button. The aim is
to give AstriOrb's site a memorable, crafted moment on an action people use often.

## Goals
- The new theme grows out of the clicked toggle (desktop or mobile) with a ragged, writhing,
  tendril-shaped edge, and covers the whole viewport.
- Only the symbiote *motion*: AstriOrb's own colours (the real page in obsidian / sand), with no
  Venom face, eyes, logo or Marvel colouring.
- Fast enough to click repeatedly, at about 900 ms total.

## Non-goals and anti-goals
- No overlay that hides the page, and no glowing rim. The edge is a clean cut-out (approach B, chosen).
- It must not slow down or break the toggle. A rapid second click must still leave the right theme.
- It must not run for visitors who prefer reduced motion, or in browsers without View Transitions.
  They get today's plain swap.

## Approaches considered
- **A. Goo covers the page, then recedes:** works everywhere and allows a glowing citron rim, but hides
  the page for about half a second. Not chosen.
- **B. New theme crawls over the old (chosen):** uses `document.startViewTransition`. The
  browser snapshots old and new, and the new snapshot is revealed through an animated
  tendril-shaped `clip-path: polygon(...)` that grows from the button. The page never disappears.

## Design
- **`src/utils/symbioteTransition.js`** (new, pure + DOM helper):
  - `buildSymbioteFrames({ x, y, width, height, seed })` returns an array of `polygon(...)` strings,
    all with the same vertex count so they interpolate. Each frame is a noisy blob centred on
    (x, y). Its radius grows from 0 to past the farthest viewport corner. A handful of
    angles get extra "tendril" reach that shoots ahead early, then the body catches up. Per-vertex
    wobble makes the edge writhe. The seed is random per switch, so no two transitions look the same.
  - `runSymbioteTransition(originEl, applyChange)`: if reduced motion is on or
    `startViewTransition` is missing, it calls `applyChange()` and returns. Otherwise it starts a view
    transition whose callback applies the change synchronously. On `ready` it animates
    `::view-transition-new(root)` with the frames via WAAPI (`pseudoElement` option), about 900 ms,
    ease-in-out.
- **`ThemeContext`**: `toggleTheme(originEl?)` computes the next theme and runs it through
  `runSymbioteTransition`. Inside the callback it uses `flushSync(setTheme)`, sets the `<html>` class
  and saves to localStorage, so the DOM is already final when the browser takes the "new" snapshot.
  The existing effect stays as is, so other theme changes still apply.
- **CSS (`index.css`)**: disable the default view-transition cross-fade for `root`
  (`animation: none; mix-blend-mode: normal`) and keep the old snapshot underneath. While switching, a
  `theme-switching` class on `<html>` turns off `transition-colors` (`transition: none !important`)
  so the new snapshot shows final colours and not a mid-fade.
- **Navbar**: both toggle buttons pass `e.currentTarget` so the spread starts at the button
  actually clicked.

## Found while verifying
Chrome (159) hangs the tab if a new view transition starts while a clip-path animation is still
running on the previous `::view-transition-new(root)`. This was reproduced on a page without
any app code. Switches are therefore queued: before each one, the running animation is
cancelled and the old transition is skipped and awaited.

## Left to the builder
Exact vertex count (~90), tendril count (5–7), wobble amplitude, and duration tuning by eye in
the browser. Unit tests for the frame builder (same vertex count, starts at the origin, last
frame covers all four corners) and for the fallback path.
