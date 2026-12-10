import type { EffectExample } from "./types";

export const effectDust: EffectExample = {
  group: "Exits",
  slug: "dust",
  name: "Dust",
  tagline: "Any view snapshots into grains that drift away on the wind, left edge first.",
  options: [
    { name: "`preset`", type: "`SwashPreset`", def: "`'dust'`", desc: "Set it to `'dust'`." },
    { name: "`grain`", type: "`number`", def: "`3`", desc: "Grain size in px. Raised automatically past about 5000 grains per burst." },
    { name: "`duration`", type: "`number`", def: "`1500`", desc: "Full effect length in ms." },
    { name: "`origin`", type: "`'left' | 'right' | 'top' | 'bottom' | 'center' | { x, y }`", def: "`none`", desc: "Where the wind starts. Without it grains leave left to right with a slight lift." },
    { name: "`direction`", type: "`'out' | 'in'`", def: "`'out'`", desc: "`'in'` plays it backwards as an entrance. Use `FlintIn` for that." },
    { name: "`field`", type: "`'cascade'`", def: "`none`", desc: "Replaces the native delay with a diagonal wave, for lists and full screens." },
    { name: "`rows`", type: "`number[]`", def: "`none`", desc: "Row boundaries in local Y used by `field: 'cascade'`: rows leave one after the other." },
  ],
  practices: [
    { kind: "do", text: "Use it for light, reversible removals: clearing a notification, archiving a row, dismissing a toast." },
    { kind: "do", text: "Keep grain at 2 to 4 px on cards and rows. Below 2 px a large view hits the 5000 grain cap and the grain is raised for you." },
    { kind: "do", text: "Hide the original with `opacity: flinting ? 0 : 1` and remove it from state after the `await`." },
    { kind: "dont", text: "Do not chain several dust exits on screen at once, a cascade on one snapshot reads better and costs one burst." },
    { kind: "do", text: "Reduced motion is handled by the library itself: the effect is skipped and the promise resolves at once, so keep your state update after the `await`." },
  ],
}
