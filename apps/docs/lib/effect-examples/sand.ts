import type { EffectExample } from "./types";

export const effectSand: EffectExample = {
  group: "Exits",
  slug: "sand",
  name: "Sand",
  tagline: "An hourglass: the middle drains first and every stream pinches inward as it falls.",
  options: [
    { name: "`preset`", type: "`SwashPreset`", def: "`'dust'`", desc: "Set it to `'sand'`." },
    { name: "`grain`", type: "`number`", def: "`2.5`", desc: "Grain size in px. Raised automatically past about 5000 grains per burst." },
    { name: "`duration`", type: "`number`", def: "`1500`", desc: "Full effect length in ms." },
    { name: "`origin`", type: "`'left' | 'right' | 'top' | 'bottom' | 'center' | { x, y }`", def: "`none`", desc: "Where the pour starts. Without it the centre drains first and the edges pinch inward." },
    { name: "`direction`", type: "`'out' | 'in'`", def: "`'out'`", desc: "`'in'` plays it backwards as an entrance. Use `FlintIn` for that." },
    { name: "`field`", type: "`'cascade'`", def: "`none`", desc: "Replaces the native delay with a diagonal wave, for lists and full screens." },
    { name: "`rows`", type: "`number[]`", def: "`none`", desc: "Row boundaries in local Y used by `field: 'cascade'`: rows leave one after the other." },
  ],
  practices: [
    { kind: "do", text: "Fits deletions with weight: photos, files, anything that should pour out rather than blow away." },
    { kind: "do", text: "Keep 2 to 3 px grain on photos so the image still reads as it pours." },
    { kind: "dont", text: "Avoid it near the bottom edge of the screen, the pour needs room below the view." },
    { kind: "do", text: "Use 1200 to 1800 ms. Shorter feels like a glitch, longer blocks the next action." },
    { kind: "do", text: "Reduced motion is handled by the library itself: the effect is skipped and the promise resolves at once, so keep your state update after the `await`." },
  ],
}
