# FF33 — Page Topology

Source: `https://www.cobragolf.com/pages/ff33`
Route: `/` (first clone in an untouched template scaffold)

## Layout

1. **SiteHeader** (sticky) — top utility bar (COBRA/PUMA links + "Free Shipping
   Over $100") and main bar (hamburger + search on mobile, COBRA wordmark,
   desktop nav: Clubs / Gear / Custom Fitting / Our Brand / On Tour / Sale,
   search/account/cart icons). Shared, site-wide chrome.
2. **FF33Tool** — the page's actual content: a 3-stage interactive club-fitting
   wizard (see below).
3. **SiteFooter** — 4-column link grid (desktop) / accordion (mobile:
   `<details>`), email signup, region selector, copyright + social icons.
4. **ChatBubble** — fixed circular button, bottom-right (visual only).
5. **CookieNotice** — fixed bottom banner, dismissible (Manage Cookies / OK).

## FF33Tool interaction model

Client-side, fully data-driven — **no interaction is server-backed**. Real
implementation was recovered from the site's own public assets
(`ff33-guide-css.css` + `ff33-guide.js`, saved alongside this file) rather
than reverse-engineered from screenshots, so the ported logic is exact, not
approximated.

Stage machine (`FF33Tool.tsx` owns all state):

- **`landing`** (default) — hand toggle (left/right) + "NEXT" button →
  `mandala`.
- **`mandala`** — a 15×15 grid (`GRID_COORDS` -7..7) where 33 specific
  (x,y) intersections ("flower of life" pattern, background
  `ff_circles.svg`) are clickable. Click → animated canvas bezier curve
  (`<canvas id="myCanvas" 600×900>`, 55-frame `requestAnimationFrame` +
  `easeOutCubic`) traces from a fixed origin (300,900) to that node's
  control points, then reveals "Click for Recommended Settings".
  Click it → `recX = -missX, recY = -missY` (opposite quadrant) → jump to
  `ff`, pre-selecting the FF-grid node at that mirrored coordinate.
- **`ff`** — the same 33 (x,y) coordinates, now labelled with COBRA's real
  FutureFit hosel setting IDs (A1 = STD/STD "primary", 8 "secondary", 24
  "tertiary"). `data-loft`/`data-lie` attributes (rendered via CSS
  `content: attr(...)` on edge cells, exactly as the original) come from a
  15-value scale (`FF_SCALE`), row-indexed for loft and column-indexed
  for lie — **lie mirrors when hand === "left"** (`[...FF_SCALE].reverse()`).
  Clicking a node highlights it green, highlights its `recs` ("also try")
  in white, dims everything else to `#727272`. RESET reloads the page;
  CLEAR just drops the selection. `?fitter=1` skips straight to this
  stage, hides RESET, and reveals the hand-toggle buttons + RH/LH chart
  link (a mode meant for in-store fitters).

The original also POSTs telemetry to a third-party webhook
(`hook.us1.make.com`) on submit — intentionally **not** ported (out of
scope: real backend / analytics infra, and firing it would hit a live
third-party endpoint from the clone).

## Data source of truth

`ff33-data.ts` transcribes the two 33-entry tables (`MANDALA_NODES` bezier
control points, `FF_NODES` setting IDs/tiers/recs) directly from the
`switch` statements in `ff33-guide.js` — see that file in this folder for
the original.

## Fidelity notes / judgment calls

- `ff33.css` is the original stylesheet almost verbatim (CDN asset URLs
  rewritten to local `/sites/...` paths); positioning of every grid cell
  and the `content: attr(data-loft|data-lie)` edge labels come from its
  existing `[data-x="n"]`/`[data-y="n"]` attribute selectors — no need to
  re-derive per-cell CSS by hand.
- Two `display: none` rules on `.mandala`/`.ff` were dropped: the original
  relies on JS toggling `element.style.display` to switch stages; this
  clone switches stages via React conditional rendering instead, so the
  base CSS must default to visible.
- `.active-node--secondary` is added (matching the original) but has no
  CSS rule in the source stylesheet either — recommended nodes are
  visually distinguished only by *not* being dimmed, which matches what
  the live site actually does.
- The original's `?fitter=1` DOMContentLoaded handler also has a dead
  `document.querySelector(".nodepop-recommendation h2").style.display=...`
  line (no `h2` exists inside that container, only an `h3` — would throw
  on the live site). Not reproduced; the rest of fitter-mode behavior is.
