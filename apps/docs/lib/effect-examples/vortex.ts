import type { EffectExample } from "./types";

export const effectVortex: EffectExample = {
  group: "Exits",
  slug: "vortex",
  name: "Vortex",
  tagline: "Grains spiral into the center and vanish.",
  options: [
    { name: "`preset`", type: "`SwashPreset`", def: "`'dust'`", desc: "Set it to `'vortex'`." },
    { name: "`grain`", type: "`number`", def: "`3`", desc: "Grain size in px. Raised automatically past about 5000 grains per burst." },
    { name: "`duration`", type: "`number`", def: "`1500`", desc: "Full effect length in ms." },
    { name: "`origin`", type: "`'left' | 'right' | 'top' | 'bottom' | 'center' | { x, y }`", def: "`none`", desc: "Where the spiral starts. Without it the edges go first and the center last." },
    { name: "`direction`", type: "`'out' | 'in'`", def: "`'out'`", desc: "`'in'` plays it backwards as an entrance. Use `FlintIn` for that." },
    { name: "`field`", type: "`'cascade'`", def: "`none`", desc: "Replaces the native delay with a diagonal wave, for lists and full screens." },
    { name: "`rows`", type: "`number[]`", def: "`none`", desc: "Row boundaries in local Y used by `field: 'cascade'`: rows leave one after the other." },
  ],
  practices: [
    { kind: "do", text: "Use it for clear all and close actions: the view collapses toward a single point." },
    { kind: "do", text: "Set an origin to collapse toward a button or a badge rather than the center." },
    { kind: "dont", text: "Avoid very wide views, the spiral flattens on long thin shapes." },
    { kind: "do", text: "3 px grain and 1500 ms is the sweet spot on cards." },
    { kind: "do", text: "Reduced motion is handled by the library itself: the effect is skipped and the promise resolves at once, so keep your state update after the `await`." },
  ],
}
