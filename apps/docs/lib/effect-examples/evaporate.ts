import type { EffectExample } from "./types";

export const effectEvaporate: EffectExample = {
  group: "Exits",
  slug: "evaporate",
  name: "Evaporate",
  tagline: "Thins upward as mist, lightening toward the page color as it goes.",
  options: [
    { name: "`preset`", type: "`SwashPreset`", def: "`'dust'`", desc: "Set it to `'evaporate'`." },
    { name: "`grain`", type: "`number`", def: "`2.5`", desc: "Grain size in px. Mist wants 2 to 3 px." },
    { name: "`duration`", type: "`number`", def: "`1500`", desc: "Full effect length in ms; omit it for 1500. Evaporating is slow by nature, so 1800 to 2200 reads better." },
    { name: "`origin`", type: "`'left' | 'right' | 'top' | 'bottom' | 'center' | { x, y }`", def: "`none`", desc: "Where the mist starts lifting. Without it the top edge goes first and drifts up." },
    { name: "`n`", type: "`[number]`", def: "`[1]`", desc: "Drift, 0.3 to 2. How far the mist curls out before it thins." },
    { name: "`direction`", type: "`'out' | 'in'`", def: "`'out'`", desc: "`'in'` condenses the view back down into place." },
    { name: "`field`", type: "`'cascade'`", def: "`none`", desc: "Replaces the native delay with a diagonal wave, for lists and full screens." },
  ],
  practices: [
    { kind: "do", text: "Use it for calm, non-destructive removals: a fog warning that lifts, a temporary banner, a dismissed hint." },
    { kind: "do", text: "Keep grain at 2 to 3 px so the view reads as vapor instead of debris." },
    { kind: "dont", text: "Avoid it for destructive actions, mist has none of the weight a delete wants." },
    { kind: "do", text: "Reduced motion is handled by the library itself: the effect is skipped and the promise resolves at once, so keep your state update after the `await`." },
  ],
}
