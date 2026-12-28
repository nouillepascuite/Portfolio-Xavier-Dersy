# Portfolio (Xavier Dersy)

Single-page portfolio site, sourced from a Claude Design project (`.dc.html`).

## Constraints
- **First 3 cards centered on screen, rest spill off the right edge.**
  All 6 project cards (fixed 320×460px) are laid out in a single
  horizontally-scrollable row. Unlike a typical "fits or scrolls" layout,
  cards 4-6 are *always* reached by scrolling, by design — only the first
  3 (natural width 1000px = 3×320 + 2×20 gap) are meant to be visible and
  centered on load. The header sits in its own `max-width: 1000px;
  margin: 0 auto` box (matching that 3-card width); the row is a separate,
  full-width sibling with `padding-left: max(0px, calc((100% - 1000px) /
  2))`, which centers card 1's left edge under the header whenever the
  viewport is wide enough (≥ ~1048px; narrower than that, the padding
  collapses to 0 and cards start flush left — a graceful fallback, not a
  bug). No visible scrollbar, no edge-fade hint — by design — and the page
  itself never gains a horizontal scrollbar regardless of viewport width.
  The header+row are centered *together as one block* vertically in the
  viewport (`justify-content: center` on the outer `min-height: 100vh`
  flex column), with the small gap between them staying fixed (the
  header's own `padding-bottom: 14px`) regardless of viewport height —
  the whole composition shifts down to stay centered, the internal
  header-to-cards spacing never stretches. (An earlier version centered
  only the row in the leftover space below a top-pinned header via a
  `flex: 1; align-items: center` wrapper around just the row — that grew
  the header-to-cards gap with viewport height, up to 300px+ on a tall
  window, which read as the cards floating away from the header rather
  than the two moving together. `justify-content: center` on the shared
  outer wrapper is the fix: it centers the sequence of children as a
  group, preserving their internal spacing, instead of centering one
  child's size within its own separately-reserved space.) Vertically, the
  page holds no-scroll down to a measured ~638px viewport height. Keep
  this in mind before changing card size/gap or the 1000px figure — they
  all derive from and must stay consistent with each other.
- **Gotcha, already hit twice:** the header's `max-width: 1000px; margin:
  0 auto` wrapper needs an explicit `width: 100%` too, whenever it's a
  flex item of the outer column wrapper. Without it, auto cross-axis
  margins suppress flex stretch per spec, so the box shrinks to its
  content width and centers itself independently — landing nowhere near
  the cards' left edge, with nothing *visibly* wrong until you measure
  it. Already in place now; if the header ever drifts out of horizontal
  alignment with card 1 again after touching the outer flex wrapper,
  check this first before anything else.
- **Responsive layout mechanism.** This file is pure inline styles (the DC
  template convention) with one small `<style>` block in `<helmet>` for
  global rules — there's no stylesheet to put normal responsive classes
  in. The pattern used for desktop/mobile differences: CSS custom
  properties defined at `:root` with desktop defaults, overridden inside
  a single `@media (max-width: 699px)` block (matching the JS
  `MOBILE_BREAKPOINT = 700` used for the frame, so "mobile" means the
  same threshold everywhere), then consumed via `var(--x, fallback)`
  inside the inline styles that need to differ — e.g. `--row-flex-direction`
  (row → column), `--card-width` (320px → `min(420px, calc(100vw - 48px))`),
  `--outer-justify-content` (center → flex-start). For plain numeric
  literals that just need to be zeroed on mobile rather than swapped for a
  different value (the row's shadow-clip-buffer padding/margins, the
  desktop-centering `padding-left` calc), a single `--desktop-only: 1 → 0`
  toggle is multiplied into the `calc()` instead of defining a named
  property per value. Follow this same pattern for future responsive
  tweaks rather than introducing a different mechanism (inline
  `matchMedia`-driven JS, a second stylesheet, etc.) — keeps the
  breakpoint logic in one place.
- `scroll-snap-type`/`scroll-snap-align` were tried and removed: snapping
  actively fights the "centered, not flush" goal — browsers proactively
  adjust the initial scroll position to snap the first snap-aligned card
  flush against the scrollport edge, which overrides the centering padding
  before the user ever scrolls. Don't re-add scroll-snap without re-testing
  that the initial centered position survives a fresh page load.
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

## Phone layout (2026-12)
Supersedes older notes below on the mobile frame (16px margins, headline
row on phones, 320×460 cards on phones, resize closing the frame).
- **Home:** 3:2 cards, picture only: no text under them (user's request).
  `data-name` is the name shown in the opened project's bar.
- `image-slot.js` sets `touch-action: none` on its image, which stopped
  scrolls that start on a card; `index.html` overrides it. Keep that.
- **Opened project:** full screen under a 52px bar (Close, name, GitHub/CTA).
  `isCompact()` = narrower than 700px *or* shorter than 500px (a phone on
  its side). Styles hang off `[data-frame-compact]`.
- Resizing (rotation, address bar, keyboard) refits the open project
  (`refit()`) instead of closing it. The phone's Back button closes it
  (`enterFullScreen()`/`leaveFullScreen()`).
- **Demos** get about 390×612. Outreach: list and store are two screens
  (`storeOpen`), the sidebar is a menu (`menuOpen`). Where Am I Going:
  picking a booking switches to the Map tab, where its details are.
- Text fields need 16px+ or iPhones zoom the page in when one is tapped.
- `mockups/what-can-i-cook/app.css` was patched by hand to match
  `src/demo.css`; a rebuild gives the same rules.

## Outreach card (newest, first in the row)
Added 2026-12 at the user's request; the empty placeholder cards
(proj-5/6) were removed then, leaving 5 cards. This supersedes older
mentions of "6 cards", proj-1 being first, and a single shared iframe.
- Card image `images/Outreach-selection.png`: a full black speech bubble (the app icon's
  corner style, sharp bottom-left), 330px of 960 wide, on mint `#9CF3AB`
  (user's picks). The logo in the Claude Design project is unchanged.
- `mockups/outreach.html` is the user's Claude Design "Outreach redesign
  with ChurnSpotter" (`project/Outreach.dc.html`), with its runtime and
  design system in `mockups/outreach/` and logos in `mockups/assets/`.
  Patches: sample shops/addresses replaced with fictional `.example` ones
  (the design had real businesses; keep it that way if re-importing),
  `window.embedReady`, and a phone-only layout (see "Phone layout") since
  the design is desktop-only.
- Each live card has its own iframe (`selectEmbed()`, created in JS inside
  the embed box), all preloaded, so both open with the zoom.

## Where Am I Going logo (proj-1), 2026-12
New logo: the "Full speed" arrow from the user's Claude Design project
"Where am I going" (`project/Marketing Assets.dc.html`, "Logo system").
- Card image `images/Where Am I Going-selection.png`: arrow only, 330px of
  960 wide, centered on `#FFF964` (user's picks).
- Mockup header and `mockups/static/favicon.svg` use the small version
  (wider gaps, for 64px and below) on a flat yellow square, with the name
  in Archivo 800, normal case. This is a deliberate difference from the
  vendored app source; keep it if the mockup is re-rendered.
- The logo rules forbid rounding, shadows, or another typeface for the name.

## Brave Hearts card (proj-2): linked aid demo
Opens `mockups/brave-hearts/demo.html` (replaced the old static Component
Sheet picture; supersedes "proj-2 has no `data-live-url`" below). Pick one
of the three aid runs and the map, data and report change together.
- Copied from the charity's private repo
  (`nouillepascuite/brave-hearts-for-ukraine-website`), so a new run or a
  corrected figure there must be brought over by hand. Never edit figures
  here only.
  - `styles/`: verbatim. `photos/`: only those used, shrunk to 1300px.
  - Data panels in `demo.html`: `.dl-panel` markup from `aid.html`, plus
    `data-hop` (the map stop a row belongs to) and the cost-table link.
    The nets rows have no `data-hop` on purpose: the report doesn't say
    which truck went to Kyiv and which to Kherson.
  - `report-02/03/06.html`: the article only; nav, analytics, newsletter
    and donate band removed. PDF links go to the live site.
  - `ukraine-map.html`: evacuation pins removed (aid runs only), web fonts
    added, phone tweaks, and extra messages: sends `drawn` and `land`,
    accepts `resume` and `seek`.
- The file is `demo.html`, not `index.html`: `serve` strips the latter to
  `/mockups/brave-hearts`, which breaks relative paths.
- `tellEmbed()` in `index.html` posts `{ portfolioShown }` to the open
  embed, so the map only plays while the card is open.
- `data-demo-cta-label` sets the headline button's text (default "Request
  Access"); http(s) links open in a new tab.

## ChurnSpotter card (proj-4): shop on one side, dashboard on the other
Opens `mockups/churnspotter/demo.html` (2026-12). The visitor shops in a
sample store; the merchant dashboard beside it re-scores them live.
- Not a redraw: `dashboard.js` is the real dashboard and onboarding screens,
  and `cs-notification.js` the real storefront widget, both bundled from the
  private repo `nouillepascuite/churn-spotter`. **Generated, don't edit**;
  rebuild with `src/build.mjs` (usage at its top). It strips the
  loader/action code, so no server code gets published; keep it that way.
- `src/engine.js` replaces the server, in memory: the app's own `calcRisk`,
  its default settings (except HIGH sends a scratch card) and 14 made-up
  visitors. `src/router-stub.js` replaces react-router and App Bridge.
- Widget differences: requests go to `engine.js` (via the `fetch` override in
  `store.html`), and it polls every 1s instead of 5s.
- `store.html` is an invented shop. It changes its address with
  `replaceState`, since the widget watches the path; relative URLs must be
  resolved before that.
- Narrow layouts are CSS overrides in `demo.html` matching the app's inline
  `grid-template-columns` strings; recheck them after a rebuild.
- Every page load starts on the onboarding, full width (`data-view` on
  `body`), with nudges already on. Finishing it shows the store and dashboard
  (the store first on phones). "Watch onboarding again" does the same.
- Time stops while the card is closed (`portfolioShown`) or the onboarding
  is showing.
- "View on Shopify" opens https://apps.shopify.com/churnspotter.

## What Can I Cook card (proj-3): the real app on sample recipes
Opens `mockups/what-can-i-cook/demo.html` (2026-12). The app itself is
invite-only and calls Claude for each search.
- `app.js`, `app.css`, `fonts/` and `licenses/` are **generated** from the
  public repo `nouillepascuite/what-can-i-cook`; rebuild with
  `src/build.mjs` (usage at its top). Only the autofocus is patched out.
- `src/engine.js` replaces the server and `localStorage`, in memory, so each
  page load starts from the same sample pantry, in light mode. It streams six
  recipes from `src/recipes.js` (30, written for the demo; no Claude call).
- `src/demo.css` fits the app to the frame (zoom, scrolling sidebar with
  Find recipes pinned). `--z` must stay in the height calcs, since `zoom`
  scales `100dvh` too.
- "Sign out" shows the real sign-in page; its button goes straight back in.
- The frame's shadow falls to the left, as in the app's design system.

## Hosting
- **Railway**: https://portfolio-xavier-dersy-production.up.railway.app
- Static site served via `npx serve` (see `package.json`'s `start` script) —
  Railway's Nixpacks builder detects Node from `package.json` and runs it.
- Deploy with `railway up --ci` from the project root once linked
  (`railway status` to check the link, `railway init` if not yet linked).
- **Don't add `-s`/`--single` to the `serve` command.** Found the hard way:
  it rewrites any URL that doesn't resolve to an exact match (including a
  `.html` file reached via `serve`'s own clean-URL redirect, which strips
  the extension before resolving it — the stripped path then doesn't match
  anything, falls through to the SPA rewrite, and silently serves the root
  `index.html` instead) back to the root page. That broke
  `mockups/where-am-i-going.html` being reachable at all — it loaded the
  main portfolio page's markup/script instead, with no error beyond a
  confusing "Unexpected token '<'" from the mismatched inline script. This
  project has no client-side routing, so there was never a reason for `-s`
  — plain `npx serve . -l $PORT` is correct and was verified to still
  serve `/`, every image, and genuine 404s correctly.

## Status
`index.html` (renamed from `Portfolio.dc.html`) is a 6-slot project grid
that's a horizontal row on desktop and a vertical stack on mobile (see
"Responsive layout" below for the mechanism). On desktop: fixed 320×460px
cards, the first 3 centered on screen (under the header, in a shared
1000px-wide visual column), cards 4-6 spilling off the right edge, always
reached by horizontal scroll (no visible scrollbar). On mobile (< 700px
viewport width): a single column, all 6 cards full-width (capped at
420px) in document order, normal vertical page scroll — intentionally
*not* respecting the desktop "no page scroll" constraint, since scrolling
down is the native mobile pattern. Header shows real name/email (Xavier
Dersy). Cards keep their layered hover shadow + lift effect (desktop only
in practice — touch has no real `:hover`, see below), and
clicking one morphs it (a FLIP-style position/size animation, not a reused
"card zoom" — the earlier click-to-zoom lightbox was removed and this is a
distinct interaction) into a fixed 1390×868px frame with a subtle "Close"
control top-left; the frame scales down proportionally (preserving aspect
ratio) on viewports smaller than ~1438×916 so it always stays fully
on-screen. **Below `MOBILE_BREAKPOINT` (700px viewport width),
`computeFrameTarget()` ignores the 1390×868 landscape aspect ratio entirely
and returns a near-full-screen rect instead** (`MOBILE_FRAME_MARGIN`, 16px,
on all sides) — the landscape-scale-to-fit math produces a tiny,
badly-proportioned box on a narrow portrait phone screen (confirmed: ~342×213
on a 390px-wide viewport, floating in a sea of white space), so mobile gets
its own branch rather than trying to force one shape to fit both cases. The
Close button's tap target was also enlarged (`padding: 12px`, was `4px`) for
touch. `image-slot.js` handles per-tile images, `support.js` is the Claude
Design runtime.

**The frame's content doesn't fill it edge-to-edge** — there's a
`FRAME_BUFFER` (56px) gap on all sides between the frame's own outer edge
and the content layers (thumbnail/picture/iframe) inside it, and both the
frame itself and the content layers get `FRAME_RADIUS` (8px) rounded
corners. The small, unopened cards stay sharp-cornered by design (not
rounded to match) — only the opened frame rounds. Both the buffer and the
radius are *animated*, not static CSS: they're 0 at the instant the frame
snaps onto the clicked card (matching its sharp, edge-to-edge look exactly)
and animate to `FRAME_BUFFER`/`FRAME_RADIUS` in lockstep with the frame's
own grow transition (reversed on close), via two helpers,
`resetContentBox()`/`bufferContentBox()`, that set explicit `top`/`left`/
`width`/`height` on each content layer. **Deliberately not the `inset`
shorthand**: for replaced elements (`<img>`, `<iframe>`), `width/height:
auto` doesn't stretch to fill available space the way it does for normal
blocks, so `inset: 32px` alone (no explicit width/height) silently
collapses them to their intrinsic default size (an iframe's ~300×150) —
hit this exact bug once, fixed by always setting explicit `width: calc(100%
- 64px)` / `height: calc(100% - 64px)` alongside `top`/`left`. The content
layers also get a subtle `FRAME_CONTENT_BORDER` (`1px solid rgba(0,0,0,
0.08)`) when buffered, so the frame's white margin and whatever's inside
(e.g. the "Where Am I Going" mockup's cream app background) don't blend
into each other with no visible edge — same animate-from-`none` pattern as
the buffer/radius, and `box-sizing: border-box` on all three content
layers so the 1px border doesn't push them 2px past the intended buffered
size. **Exception — the iframe is never resized**: the third content
layer is a clipping wrapper div (`frameEmbedRef`, `overflow: hidden`) that
animates through `resetContentBox()`/`bufferContentBox()` like the
thumbnail/picture; the iframe inside it is sized once, in px, at its final
buffered size (`prepareFrame()`) and the open/close "zoom" is a CSS
`transform` on it (`embedCoverTransform()`: scale + offset that makes the
fixed-size page cover the wrapper's current box, centered, like
`object-fit: cover`). Because the wrapper's width/height animate linearly
with the same easing as the transform, linearly interpolating
translate/scale keeps it covering at every frame (verified by scrubbing
`document.getAnimations()`; the only gap is a 1px white edge on close's
first frame when the wrapper's border switches off). The frame itself
also has `overflow: hidden`. See the live-embed tier below for why the
page is never resized.

**Gotcha — commit the snapped state before starting the transitions.**
`open()` snaps everything to the card (`transition: none`) and then sets
end values inside a `requestAnimationFrame`. Without a forced style flush
in between (`void frame.offsetWidth`), the browser never computes the
snapped values, so properties whose snap differs from their previous value
(the iframe's transform, on the first open) jump straight to the end with
no animation.

**A card can show a demo-disclaimer note in the frame's top row** via
`data-demo-note` (the sentence; no card uses it right now — proj-1's "This
is a demo with sample data…" sentence was removed at the user's request,
and its "Request Access" button moved to the headline row, below). Close
(top-left) and View Source (top-right) never move. `layoutNote()` centers
the note in the same 56px row between them when it fits on one line —
with each side padded by the *wider* of Close/View Source, so it stays
centered on the frame, not just in the leftover gap — and otherwise drops
it to its own wrapped row directly below Close, returning that row's
measured height as the extra top offset for the content below (desktop at
1024px+ fits in the row; a phone-width frame wraps to ~3 lines below
Close). An earlier version put the note *above* Close, pushing Close and
View Source down — the user asked for Close back in the top-left corner.
Close/View Source have `white-space: nowrap` so their widths (used for
that fit check) don't depend on how wide the frame happens to be at
measure time. **Found the hard way**: measuring right after changing a
*transitioning* ancestor's width can still reflect the old width for that
one synchronous read (confirmed via instrumenting `getBoundingClientRect`
directly — the note's own computed width matched the small card's old
width, not the frame's just-set target width) — so the note row's `width`
is always set explicitly from the already-known `target.w` before
measuring, never left to cascade from the frame.

**A card can also show a headline row above its content**: `data-tagline`
(the headline), optional `data-tagline-sub` (a smaller line under it), and
optional `data-demo-cta` (a mailto/href URL for a "Request Access" button —
label hardcoded, the only case so far). proj-1's catchphrase is the one on the Story/Reel cover in the user's Where
Am I Going Claude Design project: "Stop digging through your email." as the
headline, "Every flight, hotel, train, gig and dinner you've booked. Found,
sorted, mapped." as the sub-line, following the headline + serif-line pairing of the
user's own Where Am I Going Claude Design project (that split was my call
when the user asked for the catchphrase to "pop" like that design).
`layoutTagline()` places the row right below the top chrome (the Close
row, or the wrapped note row on mobile), spanning exactly the content
box's width: a wrapping flex row with the text block (`flex: 1 1 320px`)
on the left and the button on the right, vertically centered; when the
frame is too narrow for both (phones), the button wraps below the
headline, left-aligned. Unthemed defaults are larger dark DM Mono
(`--frame-tagline-size`: 20px desktop / 14px mobile, judgment calls —
overridden by a card theme, below), 16px bottom gap, and the content box
starts below the row. The chain is
`layoutNote()` → `layoutTagline()` → `extraTop`, all measured, nothing
hardcoded. **All frame chrome (Close, View Source, note, headline) is
hidden during the open/close animation**: it sits where the content is
mid-animation, so it fades in (`CHROME_FADE_MS`) only after the content
lands, and vanishes instantly on close. A fade-out was tried first and
measured overlapping the shrinking content at up to 50% opacity on mobile,
because the content moves into that space from the very first frame.
**Exception — the headline row (headline, sub-line, Request Access) is
visible during the open** (user's request): it comes *before* the content
layers in the DOM, so it paints behind them and the content uncovers it
as its top moves down. It fades in 150ms into the open (250ms fade):
any earlier and the headline, wider than the still-small frame, pokes out
beside the content. Request Access fades in later (450ms),
once the frame has nearly reached its final width, or it shows cut off at
the right edge. Keep it first in the DOM; it
still vanishes instantly on close.

**A card can theme its opened frame** via `data-theme` (proj-1:
`where-am-i-going` — the user asked for the app's own design system, from
`mockups/static/css/tokens.css`, scoped to that card only). `prepareFrame()`
copies it to the frame as `data-frame-theme` *first*, since the theme's
fonts/sizes change every measurement after it. A
`[data-frame-theme="..."]` block in `<style>` sets `--frame-*` custom
properties (tagline/note/button fonts, colors, the pill borders/
backgrounds of Close/View Source/Request Access, the content box's radius
and shadow); every chrome inline style reads them as `var(--frame-x,
<neutral default>)`, so an unthemed card falls back to the original
DM Mono/grey look unchanged. Close is an X icon (user's request) with `aria-label="Close"`, in a
32px box. It is deliberately the same neutral grey on every card and
ignores card themes (user's request). Close and View Source wrap their content in a
`<span>` so a theme can draw a pill around it without changing the 56px
button row the note layout measures. The Where Am I Going theme: the
headline uses the display recipe from the user's Claude Design project for
the app (artifact "Where am I going", `project/Marketing Assets.dc.html` +
its design system's `.u-display`): Hanken Grotesk 900, uppercase,
line-height 0.92, tracking -0.03em, `text-wrap: balance`; sized
`clamp(20px, 1.8vw, 26px)` desktop / 20px mobile (judgment calls, picked
so the headline stays one line on desktop down to 1024px and the mockup
keeps most of the height — measured mockup height 672px at 1440×920, 423px
at 1024×768, 520px on a 390px phone). Sub-line and note in Newsreader
(19px / 15px mobile, ink at 70%), Hanken Grotesk 700 pill buttons (Request Access: brand-yellow with the `4px 4px 0` ink "sticker"
shadow, a bit larger in the headline row: 14px text, `10px 20px` padding
desktop), and the mockup itself sticker-framed
(22px radius, 2px ink outline + sticker shadow). Frame background stays
white (the user didn't pick a cream frame). **Gotcha — the 2px ink outline
is a box-shadow ring (`0 0 0 2px`), not a border**, and the theme sets
`--frame-content-border-width: 0px`: Chrome rounds border widths to whole
pixels mid-transition (measured stuck at 1px from ~10% to ~70% of the
open), which leaves the wrapper's padding box up to ~2px bigger than the
linear zoom math expects and showed as a white sliver along the mockup's
bottom/right edge. Shadows paint at fractional sizes, so the cover math
stays exact (re-scrubbed: covers at every sampled frame, open and close,
desktop/1024/mobile). `prepareFrame()` reads that var to size the iframe
(an empty value means unthemed → the 1px default border).

The frame shows a stack of layers, crossfading between whichever two are
relevant for the clicked card: a base layer (the card's own thumbnail,
read generically from its `<image-slot src="...">` attribute via
`getCardThumbUrl()` — not hardcoded per card) that snaps to match the card
instantly at click time (no white flash), plus one of three "content
tiers" on top, in priority order:
1. **Live embedded site** — if the card has `data-live-url` (a plain
   URL, used as-is for the iframe's `src` — no transformation needed),
   it's loaded into an `<iframe>`. Normally it's already preloaded and
   zooms out of the card (see below); in the not-ready fallback, the
   crossfade from thumbnail to iframe only fires once *both* the frame has
   finished its grow animation *and* the page is ready (with a 5s
   safety-net timeout in case that never happens), so it never reveals a
   blank iframe mid-crossfade. **Real constraint, not a maybe**: the target
   site must not send `X-Frame-Options`/`Content-Security-Policy:
   frame-ancestors` headers blocking iframe embedding, or the embed shows
   nothing — check with `curl -sI <url> | grep -i 'x-frame-options\|frame-ancestors'`
   before wiring a project's `data-live-url` (empty output = fine). An
   earlier version of this mechanism embedded Figma prototypes instead
   (via `embed.figma.com`) — removed because the user decided against
   using Figma; if that's ever revisited, `git log` has the exact
   implementation (verified against Figma's own docs) to reference rather
   than re-deriving it.
   **The embed is preloaded, and once ready it zooms straight out of the
   card — no thumbnail/logo during the transition** (explicit user ask).
   Loading it at click time (map library, tiles, fonts — a same-origin
   iframe shares the parent's main thread) made the open animation
   visibly drop frames (measured: 3–7 dropped frames per first open on an
   M1 GPU; 300ms+ stalls under CPU throttling). So as soon as `window`
   load + `document.fonts.ready` (the note/headline measurements that size
   the iframe depend on the chrome fonts' metrics — `preloadLiveEmbed()`
   runs `prepareFrame()` once first so the card's *theme* fonts start
   loading, since a font isn't fetched until something uses it, and only
   sizes the iframe after `fonts.ready`), the first `[data-live-url]`
   card's page is loaded into the frame's single iframe in the background,
   already at its final open size (so its map fits itself to the right
   viewport and nothing inside relayouts during the animation), with the
   wrapper at `visibility: hidden` while closed (keeps it out of tab
   order/screen readers). "Ready" means `load` **plus** the page's own
   `window.embedReady` promise when it exposes one — the iframe's `load`
   fires before the map has drawn its tiles, so without it an early click
   would zoom out a blank map. When ready at click time: the wrapper is
   visible from the first frame (thumbnail hidden), the iframe starts at
   the cover transform for the card's rect and animates to identity.
   **Close is deliberately *not* the mirror of open** (user: fine seeing
   the mockup on open, not on close): the thumbnail snaps to full opacity
   underneath, the page fades out over `CLOSE_SWAP_MS` (150ms, a judgment
   call), and it's the card's own artwork that shrinks back into the card.
   An earlier version shrank the live page itself back into the card. Not ready yet (clicked
   within the first seconds, or the map's tiles never load): fallback to
   the old behavior — thumbnail grows, the page loads only after the grow
   (never competing with it) and fades in once ready (or after the 5s
   timeout); close does the same swap-to-artwork if it got revealed. It
   stays loaded after close, so reopening is instant — and keeps whatever
   state the visitor left it in. Only one embed can be preloaded at a time
   (one iframe); a second live card would replace it on open. Window resize
   while closed re-sizes the hidden iframe to the new target box. Measured
   on an M1: the first zoom after page load can skip a single frame
   (~33ms) right at its start while the browser draws the mockup for the
   first time; later opens/closes are clean.
   **Measuring this — gotcha**: default headless Playwright renders with
   SwiftShader (software GL), which shows a 1–2s freeze on the first
   reveal of the map's WebGL canvas that does *not* happen on a real GPU.
   For animation smoothness numbers, launch with `channel: "chromium"` and
   `--enable-gpu --use-angle=metal --ignore-gpu-blocklist` (check the
   WebGL renderer string says Apple/Metal, not SwiftShader). Also already
   tested and ruled out: "parking" the closed frame on-screen so the hidden
   iframe isn't off-screen made no difference — the hidden off-screen
   iframe still gets full-rate `requestAnimationFrame` callbacks.
2. **Static detail picture** — if no `data-live-url` but there's a
   `data-image`, same crossfade behavior as before (this is how proj-1's
   and proj-2's pictures still work — nothing changed for them).
3. **Blank** — if neither, the thumbnail just fades out over half the
   open duration, settling to the intentional blank frame.

A card can also carry `data-repo` (a GitHub URL): this shows a "GitHub"
link in the headline row, just before the demo button (at the right edge
of its own row on a card with no headline), opening in a new tab. It
replaced the old "View Source" link in the frame's top-right corner;
older mentions of View Source above mean that removed link. It has no
bearing on which content tier is shown. **Only set it for public repos**
(a private one is a 404 for visitors). Where Am I Going and What Can I Cook
have one. The user wants Brave Hearts and ChurnSpotter kept private;
Outreach has no repo.

Project slots filled so far: proj-1 "Where Am I Going" has `data-live-url`
pointing to `mockups/where-am-i-going.html`, built because the real app
(`where-am-i-going-production.up.railway.app`) is gated behind Google
OAuth with a manually-curated allow-list in Google Cloud Console (project
"Testing" status, not published) — most visitors couldn't get past a
login wall, so embedding the real site wasn't useful as a demo.

**This file is a real render of the actual app's own source, not an
approximation.** An earlier version hand-built the markup/CSS from scratch,
sampling colors from a marketing screenshot via Pillow — the user explicitly
rejected that ("I don't want to imagine a mockup from the screenshot, I want
you to use the actual source code") and pointed at the real private repo
(`github.com/nouillepascuite/where-am-i-going`, FastAPI + Jinja2,
server-rendered, no frontend build step). The current file is produced by:
1. Vendoring the real `templates/base.html`, `templates/index.html`,
   `booking_display.py` (icon/color mapping), `static/css/{tokens,app}.css`,
   `static/js/app.js`, and `static/favicon.svg` verbatim from that repo (via
   `gh api repos/nouillepascuite/where-am-i-going/contents/<path>` —
   `raw.githubusercontent.com` 404s since the repo is private).
2. A standalone script, `render.py` (not checked into this repo — lives in a
   scratchpad; re-derive it from the real repo if the demo ever needs
   refreshing), that imports the real `icon_for`/`color_for` from
   `booking_display.py` and a copy of the pure, DB-free `group_into_trips` /
   `TripSection` / `_format_date_range` logic from the real
   `backend/app/routes/home.py` (everything else in that module needs a live
   DB/auth and isn't reusable). It builds ~7 fake `SimpleNamespace` "Booking"
   objects (no real confirmation codes/addresses — the real repo's own
   CLAUDE.md requires this), with explicit `hour`/`minute` per booking (a
   `now + timedelta(days=N)` with no time override inherits the script's
   actual run-time clock — hit this bug once, fixed via an `at(day_offset,
   hour, minute)` helper), then renders the real `index.html` template
   through Jinja2 with `mapbox_token="demo"` — a truthy placeholder string,
   not a real credential, whose only job is to satisfy the template's
   `{% if mapbox_token %}` gate so it emits the map script tags instead of
   its own "needs a Mapbox token" placeholder. `render.py` also dumps the
   same fake bookings to `bookings.json` (same field names as the real
   `list[Booking]` response from `backend/app/routes/bookings_api.py`'s
   `/api/bookings`) for the map layer described below.
3. Two small patches to the rendered output: asset paths rewritten from
   absolute (`/static/...`) to relative (`static/...`, since this is served
   from a `mockups/` subpath, not domain root) and `/auth/logout` → `#` (no
   real logout endpoint).
4. Four patches to the vendored `app.js`:
   - **`window.embedReady`** (portfolio-only, not in the real app): a
     promise that resolves once `initMap()` has finished (incl. its
     `fitBounds`) and the map has then fired `idle` (forced via
     `triggerRepaint()` so it fires even if nothing else changes). The
     portfolio waits on it before treating the preload as ready; it uses
     the `window.WAIG_MAP` handle `initMap()` already exposed.
   - The sync button's real handler streamed `/sync/run`; since there's no
     real backend here, it's replaced with a fake instant "Checking inbox
     (demo)…" → "Up to date (demo data)" sequence — same visual feedback,
     honestly labeled "(demo)" rather than pretending to be real.
   - **Mapbox GL → MapLibre GL.** The real app uses Mapbox GL JS, which
     needs an account-scoped access token — embedding one in this public
     portfolio's page source would let anyone lift and spend against it.
     MapLibre GL is an API-compatible fork (same `Map`/`Marker`/
     `LngLatBounds` classes, same method names) so the swap is just a
     rename (`mapboxgl` → `maplibregl` everywhere, incl. the CDN
     `<script>`/`<link>` tags) plus pointing `style:` at a free, keyless
     vector basemap (`https://basemaps.cartocdn.com/gl/positron-gl-style/style.json`
     — CARTO's own Positron style over OpenStreetMap data, self-contained,
     no key required) instead of `mapbox://styles/mapbox/light-v11`. All
     the real map logic — marker placement, `setActivePin`, the
     `greatCircleArc()`/`addBookingPaths()` greatcircle route-line drawing
     for bookings that have a `destination_lat`/`destination_lng` (the
     flight and the airport transfer, in this sample data), `flyTo` on
     selection, `fitBounds` on load — is untouched.
   - The real `initMap()` fetches `/api/bookings` (a live DB query); with
     no backend here it fetches the static `static/data/bookings.json`
     (same shape) instead — one URL changed, nothing else.
5. **No demo-disclaimer wrapper inside this file at all anymore** — an
   earlier version wrapped the real `.app-shell` in a `.demo-wrap`/
   `.demo-banner` div with a disclaimer sentence + "Request Access" mailto
   button rendered *inside the iframe's own document*, with extra top
   padding to keep it clear of the portfolio's own "Close" button sitting
   at the same corner. Per explicit request, that moved out of the mockup
   entirely and into the portfolio's own frame chrome (`index.html`; since
   then the sentence was dropped and only the "Request Access" button
   remains, in the headline row). This file is now the real app's markup/CSS/JS
   completely unmodified in that respect (only the sync-button/map/
   asset-path patches described above remain).

Trip grouping/tagging ("Past"/"Upcoming"/would-be "Now") comes from the
real `group_into_trips` logic running on the fake dates above, not
hardcoded — so it'll re-tag correctly (or need new relative dates) as real
time passes the fake ones by. The map correctly omits pins for past
bookings (same `end_at >= now` filter the real `initMap()` applies) while
still flying to/highlighting them from the timeline, since that part of
`selectBooking()` uses the row's own `data-lat`/`data-lng`, not the map's
pin set.

All five cards have a `data-live-url`. proj-1 and proj-3 have a `data-repo`.

`Portfolio-export.dc.html` has drifted significantly from `index.html`
(still has the old lightbox code, placeholder name/email, different
dimensions) — treat it as a stale fork, not a current alternate layout,
until/unless it's deliberately brought back in sync.

Known limitation: `image-slot.js`'s drag-and-drop upload persistence only
works inside Claude Design's own preview (`window.omelette` bridge) — on
Railway the slots are read-only; new images need to be added by editing
`index.html`'s `src` attributes directly and committing the file.
