import type { EffectExample } from "./types";

export const effectSweep: EffectExample = {
  group: "Exits",
  slug: "sweep",
  name: "Sweep",
  tagline: "A gust takes the view from one edge to the other, lifting it into an arc.",
  options: [
    { name: "`preset`", type: "`SwashPreset`", def: "`'dust'`", desc: "Set it to `'sweep'`." },
    { name: "`grain`", type: "`number`", def: "`4`", desc: "Grain size in px. Raised automatically past about 5000 grains per burst." },
    { name: "`duration`", type: "`number`", def: "`1500`", desc: "Full effect length in ms." },
    { name: "`origin`", type: "`'left' | 'right' | 'top' | 'bottom' | 'center' | { x, y }`", def: "`none`", desc: "Which edge the gust enters from. Without it the right edge lifts first and the arc flies right." },
    { name: "`direction`", type: "`'out' | 'in'`", def: "`'out'`", desc: "`'in'` plays it backwards as an entrance." },
    { name: "`field`", type: "`'cascade'`", def: "`none`", desc: "Replaces the native delay with a diagonal wave, for lists and full screens." },
  ],
  practices: [
    { kind: "do", text: "Use it to clear a surface: a desk, a queue, a full inbox, a stack of stale alerts." },
    { kind: "do", text: "Pair it with `origin: 'left'` or `'right'` so the gust has a direction the eye can follow." },
    { kind: "dont", text: "Do not sweep a view sitting hard against the edge it flies toward, the arc lifts off screen." },
    { kind: "do", text: "Add `field: 'cascade'` on a list so rows leave in reading order instead of all at once." },
    { kind: "do", text: "Reduced motion is handled by the library itself: the effect is skipped and the promise resolves at once, so keep your state update after the `await`." },
  ],
}
