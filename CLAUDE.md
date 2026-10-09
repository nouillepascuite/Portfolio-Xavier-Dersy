# Portfolio (Xavier Dersy)

Single-page portfolio site, sourced from a Claude Design project (`.dc.html`).

## Constraints
- **One horizontally-scrollable row, fixed-size cards.** All 6 project
  cards (fixed 291×420px) are laid out in a single row (natural width
  1846px = 6×291 + 5×20 gap) instead of wrapping to multiple rows. The
  shared header+row wrapper's max-width is 1846px, so above ~1894px
  viewport width (1846 + 48px outer padding) all 6 cards show with zero
  scrolling; narrower than that, the row scrolls horizontally (drag/
  trackpad swipe, no visible scrollbar, no edge-fade hint — by design) while
  the page itself never gains a horizontal scrollbar. Vertically, the page
  holds no-scroll down to a measured ~598px viewport height — much more
  comfortable than the old two-row layout's ~900px floor. Keep this in mind
  before changing card size or gap — those shift the 1846px figure (and the
  1894px/598px thresholds) everything else derives from.
- The row uses `overflow-x: auto`, which per the CSS spec also forces
  `overflow-y` to compute as `auto` (can't scroll one axis while leaving the
  other truly `visible`) — the row has extra `padding-top`/`padding-bottom`
  plus equal negative `margin-top`/`margin-bottom` so its clip boundary
  clears each card's hover shadow+lift without affecting page layout, and
  `pointer-events: none` on the row itself (with `pointer-events: auto` on
  each card) so that invisible padding buffer doesn't intercept clicks meant
  for the header above it. If you touch the row's sizing/padding, re-verify
  both the hover shadow isn't clipped and the header's mailto link is still
  clickable at a wide viewport.
- Single self-contained HTML file (plus its Claude Design runtime script,
  if the export includes one) — no build step, no framework, no backend.

## Working with this project
- The source of truth is whatever `.dc.html` file gets copied in from Claude
  Design — treat it as the current spec; update this file when the design
  changes materially (layout, sections, interaction model) rather than
  letting it drift out of date.
- Before making changes, check actual file contents and any accompanying
  runtime script rather than assuming structure from this doc.
- Prefer small, verifiable edits: after a change, confirm the page still
  fits one screen with no scroll before moving on.

## Best practices for AI-assisted changes
- **Verify, don't assume.** Before reporting that something works, matches a
  reference, or is deployed, actually check it — load the page, read the
  real DOM/computed output, run the code — rather than declaring success
  from inference or memory alone.
- **Don't invent unspecified content or structure.** If a detail isn't
  given (copy, an extra UI element, a design nuance), leave a clearly
  labeled placeholder or ask — don't fabricate it and present it as if it
  were part of the spec.
- **Confirm before anything destructive or hard to reverse**: deleting
  files or git history, force-pushing, discarding uncommitted work,
  deleting or unpublishing a hosted repo.
- **Keep diffs small and readable.** Prefer focused, targeted edits over
  rewriting more than what was asked for.
- **Re-check the core constraint after every change**: one page, no
  scroll, at common screen sizes.

## Hosting
- **Railway**: https://portfolio-xavier-dersy-production.up.railway.app
- Static site served via `npx serve` (see `package.json`'s `start` script) —
  Railway's Nixpacks builder detects Node from `package.json` and runs it.
- Deploy with `railway up --ci` from the project root once linked
  (`railway status` to check the link, `railway init` if not yet linked).

## Status
`index.html` (renamed from `Portfolio.dc.html`) is a 6-slot project row
(single horizontal row, not a wrapping multi-row grid), fixed 291×420px
cards, 1846px natural/no-scroll content width — scrolls horizontally (no
visible scrollbar) below that. Header shows real name/email (Xavier Dersy)
and shares the same (wider) column as the row. Cards keep their layered
hover shadow + lift effect, and
clicking one morphs it (a FLIP-style position/size animation, not a reused
"card zoom" — the earlier click-to-zoom lightbox was removed and this is a
distinct interaction) into a fixed 1390×868px empty/white frame with a
subtle "Close" control top-left; the frame scales down proportionally
(preserving aspect ratio) on viewports smaller than ~1438×916 so it always
stays fully on-screen. Frame content is intentionally blank — no per-project
detail content has been added yet. `image-slot.js` handles per-tile images,
`support.js` is the Claude Design runtime.

Project slots filled so far: proj-1 "Where Am I Going", proj-2 "Brave
Hearts for Ukraine", proj-3 "What Can I Cook?", proj-4 (sparkles icon).
proj-5 and proj-6 are still empty placeholders.

`Portfolio-export.dc.html` has drifted significantly from `index.html`
(still has the old lightbox code, placeholder name/email, different
dimensions) — treat it as a stale fork, not a current alternate layout,
until/unless it's deliberately brought back in sync.

Known limitation: `image-slot.js`'s drag-and-drop upload persistence only
works inside Claude Design's own preview (`window.omelette` bridge) — on
Railway the slots are read-only; new images need to be added by editing
`index.html`'s `src` attributes directly and committing the file.
