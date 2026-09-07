# Portfolio (Xavier Dersy)

Single-page portfolio site, sourced from a Claude Design project (`.dc.html`).

## Constraints
- **One page, no scrolling.** Everything must fit in the viewport at once —
  no vertical or horizontal scroll on any supported screen size.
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
Imported from Claude Design and deployed: `index.html` (renamed from
`Portfolio.dc.html`) is a 6-slot project grid with a zoom-to-expand
lightbox, `image-slot.js` handles per-tile image uploads, `support.js` is
the Claude Design runtime. `Portfolio-export.dc.html` is an alternate wider
layout, not currently deployed.

Known limitation: `image-slot.js`'s drag-and-drop upload persistence only
works inside Claude Design's own preview (`window.omelette` bridge) — on
Railway the slots are read-only. Header still has placeholder name/email.
