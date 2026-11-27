# 002 — Deep audit: Zap, Morph, Snap, Print, Puff, Unfold, Evaporate, Blinds, Confetti

- **Status**: DONE
- **Commit**: 2cd9319
- **Severity**: MEDIUM
- **Category**: 2 (easing/feel), 3 (physicality), 7 (cohesion), plus docs accuracy
- **Estimated scope**: 4 files (engine, fx-data, fx-tiles API, effect-variant), ~120 lines

## Recon

Stack and conventions are the ones recorded in plan 001: one Canvas2D grain engine
(`packages/flint/src/grain/engine.ts`), variants stepped per grain with `delay`/`life` in progress
units; exits use `t²`/`eo` accelerations, entrances `backOut`; reduced motion is global. The docs
surface is `apps/docs/lib/fx-data.ts` (knobs, hints, copy, tiles) and
`components/fx/effect-variant.tsx` (stage).

## Findings

Confirmed at the cited lines by reading and by driving each variant with a stubbed frame clock.

| # | Severity | Location | Finding | Fix |
| --- | --- | --- | --- | --- |
| 1 | HIGH | `engine.ts:715` (`zap`) | Tagline says "stepped scan lines" but the delay is `g.r1 * 0.5`, i.e. random order — no line ever scans. Flicker floor is `0.62`, so 4 in 10 grains look half-faded from the first frame. | Row-based delay; flicker floor 0.78; step count from a knob. |
| 2 | HIGH | `engine.ts:917` (`blinds`), `fx-data.ts:79` | Blinds is in `ATLAS`, so the origin control is shown, but an origin replaces the row delay entirely — picking any origin silently destroys the slat illusion. | `ownsOrigin: true` on blinds so rows always win. |
| 3 | MEDIUM | `engine.ts:845` (`unfold`) | `o.dark` = `v * 0.4 * y` never decays: every landed grain is 40 % black until `t = 1`, then snaps to zero. The crease reads as a grey film, not a fold. | Multiply by `(1 - ss(t))`; add a paper highlight along the crease. |
| 4 | MEDIUM | `fx-data.ts:96` (`defaultsFor`) + `effect-variant.tsx:47` | `VariantStage` only forwards `origin` when it is `"touch"`, so a non-touch default origin (needed for confetti) is dropped on the stage. | Pass the parsed origin for every non-`auto` value. |
| 5 | MEDIUM | `fx-data.ts:651` (`confetti` tile 1) | The "Ship a release" receipt assembles *in* (confetti reversed) although confetti is an exit; `DocScene` hardcodes `direction: "in"`. | Add `dir` to the doc spec, default `"in"`, set `"out"` for confetti. |
| 6 | LOW | `engine.ts:815` (`evaporate`) | Sway is a fixed ±10 px at 7 rad/s on every grain, so the mist reads as vibration, and `k` reaches 0.9 paper, which on a light page erases detail early. | Amplitude grows with `t`, slower frequency, `k` capped at 0.78, drift knob. |
| 7 | LOW | `engine.ts:961` (`confetti`) | Launch arc is fixed at ±1.2 rad and spin is uniform, so all bits leave in the same fan. | Arc from a knob, per-grain spin and flutter frequency, `shade` depth on tinted bits. |
| 8 | LOW | `engine.ts:715`–`961` | Four of the nine tunables have no control, so the playground cannot reach them. | `n` knobs: zap flicker, confetti spread, blinds stagger, evaporate drift, unfold crease. |

Cleared (no change): `snap` (distance-ordered, random azimuth at the touch point, 1.08 end budget),
`print` (row-ordered ink bleed, black tint resolving to the real colours), `puff` (cloud growth then
thin, alpha held while it rises), `morph` (brightness-ranked pairing, arc offsets, crossfade at
0.3–0.7). None of the nine drops below `scale(0.35)`, all finish inside `end`, all inherit the
global reduced-motion skip.

Found while verifying, not in the first pass:

| # | Sev | Where | Problem | Fix |
|---|-----|-------|---------|-----|
| 9 | HIGH | `effect-variant.tsx:45` (`VariantStage`) | `morph` is a custom pair variant with no `start`, so the stage's `gen.dissolve()` resolved with an empty burst — the morph page's main stage did nothing at all, whatever was clicked. | Stage drives `useDissolveMorph` over two stacked views and swaps them, both directions, hiding the pair mid-morph. |
| 10 | LOW | `engine.ts:846`, `fx-data.ts:59` | Crease strength defaulted to `0.5` while the engine also defaulted to `0.5`, so the slider read as a half-strength scale nobody could reach from the docs. | Engine default `1` (clamped 0.2–3), knob and example default `1`; the shipped look is unchanged. |

## Target

- `zap`: `timing` = `(g.row / max(1, rows - 1)) * 0.5 + g.r1 * 0.08`; `steps = clamp(3, 5 + (n - 1) * 5)`;
  flicker `0.78 + 0.22 * (sin > 0 ? 1 : 0)`.
- `blinds`: `ownsOrigin: true`; delay `(row / max(1, rows - 1)) * 0.55 * clamp(0.3, 1.5, n) + r1 * 0.04`;
  `k = 0.5 * turn^0.6`, `dark = 0.5 * (1 - turn)`.
- `unfold`: `tint: 'paper'`; `dark = v * 0.45 * n * y * (1 - ss(t))`; `k = 0.4 * v * (1 - y)`.
- `evaporate`: `k` capped at `0.78`; `cx += sin(t * 4.2 + r5 * τ) * (6 + 10 * t) * drift * e`.
- `confetti`: arc `-π/2 ± 0.8 * spread`; per-grain spin `(0.8 + r3 * 0.6)` and flutter `7 + r4 * 6`;
  `shade = 0.75 + 0.25 * sin(t * 11 + r4 * τ)`; default origin `bottom`.
- All knobs default to `1` (unfold crease `0.5`) so the current look is unchanged at defaults.

## Boundaries

- Do not touch `dust`, `sand`, `ember`, `pixel`, `vortex`, `shatter`, `stream`, `gather`, `rain`,
  `sparkle`, `sink`, `charge`, `peel`, `melt`, `iris`, `bloom`, `fizz`, or the engine loop.
- No new art components, no new dependencies, `grain` values unchanged.
- Keep `delay + life <= end - 0.05` for every knob extreme.

## Verification

- `pnpm --filter react-flint test` (13 passed), `build`, `pnpm --filter docs typecheck`, `docs build`
  (41 static routes) — all clean.
- Stubbed-clock frame sampling per variant: zap rows drain top-down; blinds drain top-down even when
  the click lands at the bottom of the card; unfold's mean luminance is lower at `n = 2` than at
  `n = 0.1` and rises again as the grains land; confetti fans 672 → 1400 px wide between `n = 0.4`
  and `n = 2` and starts at the bottom edge; evaporate drifts 80 px further and spreads 80 px wider
  at `n = 2`.
- Native-clock smoke on all nine pages plus morph both ways, print tile, confetti ship tile: burst
  draws, overlay clears, card returns, no console error, warning or unhandled rejection anywhere.
