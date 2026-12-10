import type { EffectExample } from "./types";

export const effectRipple: EffectExample = {
  group: "Exits",
  slug: "ripple",
  name: "Ripple",
  tagline: "One crest runs out from the touch point and carries the view with it, ring by ring.",
  options: [
    { name: "`preset`", type: "`SwashPreset`", def: "`'dust'`", desc: "Set it to `'ripple'`." },
    { name: "`grain`", type: "`number`", def: "`3`", desc: "Grain size in px. Raised automatically past about 5000 grains per burst." },
    { name: "`duration`", type: "`number`", def: "`1500`", desc: "Full effect length in ms; omit it for 1500. 1400 lets the rings separate, and under about 900 ms they blur into one another." },
    { name: "`origin`", type: "`'left' | 'right' | 'top' | 'bottom' | 'center' | { x, y }`", def: "`center`", desc: "Where the stone lands. Without it the crest starts in the middle of the view." },
    { name: "`direction`", type: "`'out' | 'in'`", def: "`'out'`", desc: "`'in'` runs the rings backwards and settles the view as an entrance." },
    { name: "`n`", type: "`[number]`", def: "`[1]`", desc: "Crest height, 0.4 to 2.5. How far the wave lifts the grains." },
    { name: "`field`", type: "`'cascade'`", def: "`none`", desc: "Replaces the native delay with a diagonal wave, for lists and full screens." },
  ],
  practices: [
    { kind: "do", text: "Use it for a click that lands somewhere: dismissing a chip, deleting a tile, confirming a spot." },
    { kind: "do", text: "Pass the pointer position as `origin`, the crest then starts where the finger actually was." },
    { kind: "dont", text: "Do not start it from a corner on a wide view, the far side of the wave is spent before it arrives." },
    { kind: "do", text: "Grain 2.5 to 4 px keeps the rings continuous, coarser grains break the crest into steps." },
    { kind: "do", text: "Reduced motion is handled by the library itself: the effect is skipped and the promise resolves at once, so keep your state update after the `await`." },
  ],
}
