# 001 — Grow the effect set from 23 to 33 with motion that follows the house curve

- **Status**: DONE
- **Commit**: 2cd9319 (implemented on top, uncommitted)
- **Severity**: MEDIUM (feature gap, plus the motion rules the new work must obey)
- **Category**: 8 — Missed opportunities (with categories 2, 3, 5 applied to every new variant)
- **Estimated scope**: 8 files, ~1.9k lines (engine, types, tests, docs data, docs copy, sidebar)

## Recon (recorded before judging)

- **Stack**: pnpm monorepo. `packages/flint` is the published library (React 19, Canvas2D grain
  engine, tsup, vitest). `apps/docs` is a Next.js 16 App Router site. No motion library: CSS
  transitions and the Canvas engine carry everything.
- **Where motion lives**: `packages/flint/src/grain/engine.ts` (variant math, one `GrainVariant`
  per preset, driven by `delay`/`life` in progress units and a `step()` that writes into a shared
  `Out` struct); `apps/docs/app/globals.css` (transitions, `--ease-out` token at line 37,
  `--ease` token near 3274); tile scenes in `apps/docs/components/fx/fx-tiles.tsx`.
- **Conventions**: easing is a single strong ease-out token `--ease-out:
  cubic-bezier(0.22, 1, 0.36, 1)`; durations are 0.12–0.3s on UI, longer only for the effect
  itself; reduced motion is a global `animation-duration: 0.001ms` kill switch (line 3044) plus
  per-surface exceptions; the engine reads `prefers-reduced-motion` live and resolves without
  animation.
- **Personality**: tactile and craft-forward. Paper, wax, sand and glass metaphors; copy is calm,
  concrete, no exclamation marks.
- **Frequency map**: effect pages and example tiles are *occasional* (a tap on a demo card),
  hover/press on tiles and catalog cells is *tens of times a day* on a docs site. New motion is
  therefore allowed to be expressive on the canvas, while the DOM around it stays ≤200ms.

## Problem

The library ships 23 effects and every list (`README`, quickstart, examples page, footer row per
group, `SwashPreset`, the vitest registry assertion) is hard-coded to that number. The catalogue
also lacks four *families* of motion that the existing variants cannot express: heavy physical
breakage, gust-driven shear, aperture and slat masks, and playful particle motion. Adding them
means touching the parts below.

## Target

Ten new presets, each a `GrainVariant` in `engine.ts`, appended to `VARIANTS`, with these exact
mechanics (all delays/lifes are progress units of `end`, not seconds; `extra` slots are the
per-grain scratch the engine hands the variant):

| Preset | Group | `grain` | `extra` | Timing (delay, life) | Step behaviour |
| --- | --- | --- | --- | --- | --- |
| `crumble` | Exits | 5 | 3 | `(ly/h)*0.35 + (1-lx/w)*0.1 + r1*0.14`, life `0.5` | chunks break bottom-first, sideways scatter, tumble spin, squash at 0.55, fade from 0.32 |
| `sweep` | Exits | 4 | 4 | `(1-lx/w)*0.4 + (ly/h)*0.12 + r1*0.08`, life `0.45` | right-edge-led gust: x accelerates (t²), y rides a `sin(πt)` arc up then gravity down, tilt with travel |
| `unravel` | Exits | 3 | 2 | `(lx/w)*0.45 + (1-ly/h)*0.12 + r1*0.08`, life `0.45` | columns let go top-down, fall and thin (`s` 1→0.45), fade from 0.25 |
| `evaporate` | Exits | 2.5 | 0, `tint:'paper'` | `(ly/h)*0.3 + r1*0.22`, life `0.6` | rises with a slow sway, shrinks, `k` ramps toward the paper tint so it turns to mist |
| `unfold` | Entrances | 4, `natural:'in'` | 3 | `(1-ly/h)*0.5 + r1*0.06`, life `0.5` | grain starts pulled toward the bottom fold line, `backOut` release, crease darkened by `dark` |
| `bloom` | Entrances | 3, `natural:'in'` | 2 | `r1*0.5`, life `0.45` | starts as a tight cloud from the centre, `backOut` closes it, `s` 0.35→1 with a small overshoot |
| `iris` | Special | 3, `natural:'both'`, `ownsOrigin`, `tint:'dominant'` | 2 | radial `dn*0.55 + r1*0.08`, life `0.4` | aperture: grains on the ring glow (`k`), then collapse (`s`→0.4) and fade; `in` opens outward |
| `blinds` | Special | 4 | 1 | `(row/(rows-1))*0.55 + r1*0.06`, life `0.35` | slat flip per row: `s` 1→0.45 with `dark` peak at the start of the turn and a `shade` highlight through the middle |
| `confetti` | Casual | 5, `tint:'dominant'` | 4 | `r1*0.25`, life `0.75` | launch up, gravity, fast spin, per-grain `k` so bits mix tinted and untinted, flutter sway |
| `fizz` | Casual | 3 | 2 | `r1*0.55`, life `0.3` | carbonation: jitter in place at 0.4, then pop upward with `s` shrink and a hard fade |

Every step keeps exit `ease-out` character (`t*t` or `eo`/`ss` on the axis that leaves the
screen), entrance `backOut`, and never `scale(0)` — smallest start scale is 0.35 (`bloom`).
Durations come from the docs defaults: 1500ms for exits, 1200ms for entrances, 1100ms for
`confetti`/`blinds`, 1000ms for `fizz`.

## Repo conventions to follow

- Variant shape: `packages/flint/src/grain/engine.ts:232` (`dust`) — `grain`, `spread`, `jitter`,
  `timing`, optional `prepare`, `step`. `shatter` at line 1010 is the custom-shape exception, not
  used here.
- `o.a` default is `1 - ss(t)`; a variant that should stay opaque assigns `o.a` itself (see
  `puff` at line 640).
- `natural: 'in'` + `backOut` is how every entrance is written (`gather` line 396).
- Docs data: add to `GRAIN`, `ATLAS`, `STAGE_HINTS`, `FX_COPY`, `TILE_META`, `FX` in
  `apps/docs/lib/fx-data.ts`; two tiles per effect in `TILE_SPECS` reusing existing scene kinds
  (`list`, `one`, `tags`, `grid`, `doc`, `appear`, `frames`) and existing art components.
- Copy voice: short declarative tagline, lowercase list of two example tiles, no exclamation
  marks. Mirror `dust` in `apps/docs/lib/effect-examples.ts:22`.

## Steps

1. `packages/flint/src/effects/types.ts`: append the ten names to `SwashPreset`, bump the "23
   effects" doc comments to 33.
2. `packages/flint/src/grain/engine.ts`: add the ten variants before the `ripple` section and
   register them in `VARIANTS` (keep the group order of the existing record).
3. `packages/flint/tests/effects.test.tsx`: add the ten names to `PRESETS`, change the assertion
   to 33 and its title.
4. `apps/docs/lib/fx-data.ts`: `GRAIN`, `ATLAS` (all ten except the two entrances), `caps` not
   needed beyond ATLAS membership, `durationDef` (1100 for `confetti`/`blinds`, 1000 for `fizz`,
   1200 entrances), `STAGE_HINTS`, `FX_COPY`, `TILE_META`, `TILE_SPECS`, and the `FX` glyph
   functions for the ten (5×5 generative glyph, `sq`/`warm` where it reads).
5. `apps/docs/lib/effect-examples.ts`: ten full entries (intro, code, demo, options, practices)
   mirroring the `dust` entry, in their group blocks.
6. `apps/docs/components/docs-sidebar.tsx`: add the ten links to their group lists.
7. Counts and copy: `apps/docs/app/docs/examples/page.tsx:10`, `app/docs/quickstart/page.tsx:20,
   39,96`, `app/layout.tsx:75`, `app/page.tsx:107,171,277`, `components/install-tabs.tsx:78,135`,
   `packages/flint/README.md:3` and the effect table, `src/index.ts:1`, `types.ts` comments.
8. `packages/flint/README.md`: add the ten presets to the correct group rows.

## Boundaries

- Do NOT touch `morph`, `shatter`, `peel` or `melt` (custom draw paths), the engine loop, the
  overlay, or any existing variant's numbers.
- Do NOT add dependencies, providers or new art components.
- Keep `grain` ≤ 5 so no burst crosses the 5000 grain cap on the demo cards.
- If a cited line no longer matches, adapt to the code found rather than reverting it.

## Verification

- **Mechanical**: `pnpm --filter react-flint test`, `pnpm --filter react-flint build`,
  `pnpm --filter docs typecheck`, then `pnpm docs:dev` and load the ten new pages, the effects
  index and the examples page with no console errors and no hydration warnings.
- **Feel check**, on `/docs/effects/<slug>` for all ten, at 10% playback in the DevTools
  Animations panel:
  - `crumble` chunks rotate and squash, not stretch; the last row leaves last.
  - `sweep` reads as a gust from one side, not a straight drift (dust is the control).
  - `unravel` strands release top-down and stay in their columns.
  - `evaporate` lightens toward the paper tint before it fades.
  - `unfold` never starts from nothing, and the crease darkens at the fold.
  - `blinds` flips row by row with a visible shade sweep.
  - `iris` collapses toward the touched point, the ring brighter than the interior.
  - `confetti` bits spin and flutter down rather than fall in a line.
  - Press a tile twice quickly: the second burst retargets, it does not stack a copy.
  - Toggle `prefers-reduced-motion`: the promise resolves and the card swaps instantly.
- **Done when**: every new page renders, every tile plays, and the ten presets appear in the
  sidebar, the effects index and the examples page.

## Result (verified)

- `pnpm --filter react-flint test` 13/13, `pnpm --filter react-flint build`, `pnpm --filter docs
  typecheck` and `pnpm --filter docs build` (41 static pages, 33 effect routes) all pass. No
  hydration warnings and no console errors in the Next dev log.
- Each variant was driven with a stubbed `requestAnimationFrame` clock and its grain centroid,
  bounding box and coverage sampled per frame:
  - `crumble` centroid falls 635 → 820 with width 240 → 272 (side scatter) and squash at the end.
  - `sweep` centroid moves right 386 → 435, lifts to 585, falls back to 633 (arc).
  - `unravel` bottom edge extends 673 → 795 while columns release left to right.
  - `evaporate` centroid rises 633 → 577 with sway, coverage fades last.
  - `unfold` opens from a 6 px line to a 78 px frame, centroid rising.
  - `bloom` frame grows 64 → 208 px wide across the whole duration from the centre.
  - `iris` clears the touched half first (left 646 → 0 while right holds at 437).
  - `blinds` clears the top third first (743 → 4), then middle, then bottom.
  - `confetti` rises to 578 then falls to 623 while bits spin.
  - `fizz` top edge shoots 599 → 459 with jitter, coverage collapsing behind it.
- Tiles, the playground `Play`, the examples gallery (33 cards in group order) and the
  `dissolve` promise resolution all checked in the browser; every burst ends and clears the
  overlay.
