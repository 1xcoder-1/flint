import type { EffectExample } from "./types";

export const effectPopcorn: EffectExample = {
  group: "Casual",
  slug: "popcorn",
  name: "Popcorn",
  tagline: "Kernels pop straight up where they sit, squash, stretch, and fade on the way down.",
  options: [
    { name: "`preset`", type: "`SwashPreset`", def: "`'dust'`", desc: "Set it to `'popcorn'`." },
    { name: "`grain`", type: "`number`", def: "`5`", desc: "Grain size in px. A kernel has to stay a kernel: 4 to 7 px." },
    { name: "`duration`", type: "`number`", def: "`1500`", desc: "Full effect length in ms; omit it for 1500. 1100 to 1600 keeps the pot busy without boiling over." },
    { name: "`n`", type: "`[number]`", def: "`[1]`", desc: "Pop height multiplier, 0.5 to 2 (about 180 to 680 px at the peak). Only the short hops land in time to bounce; a strong pop fades out at its apex." },
    { name: "`origin`", type: "`'left' | 'right' | 'top' | 'bottom' | 'center' | { x, y }`", def: "`none`", desc: "Where the heat sits: kernels pop in order of distance from it. Without it the order is random, tipped slightly top row first." },
    { name: "`direction`", type: "`'out' | 'in'`", def: "`'out'`", desc: "`'in'` is the bag filling: kernels drop in and settle." },
    { name: "`field`", type: "`'cascade'`", def: "`none`", desc: "Replaces the native delay with a diagonal wave, for lists and full screens." },
  ],
  practices: [
    { kind: "do", text: "Use it for playful empties: clearing a cart, bursting a bubble list, a movie-mode job finishing." },
    { kind: "do", text: "The hops are all different heights on purpose; that chaos is the read, so keep the duration above 1100." },
    { kind: "dont", text: "Do not popcorn destructive deletes in a work tool, kernels falling makes a loss look like a snack." },
    { kind: "do", text: "Wide grain kills the bounce; if the view must stay calm, this is confetti's cousin, not puff's." },
    { kind: "do", text: "Reduced motion is handled by the library itself: the effect is skipped and the promise resolves at once, so keep your state update after the `await`." },
  ],
}
