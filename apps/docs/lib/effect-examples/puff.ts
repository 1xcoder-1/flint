import type { EffectExample } from "./types";

export const effectPuff: EffectExample = {
  group: "Exits",
  slug: "puff",
  name: "Puff",
  tagline: "Billows out of the view as smoke, swelling then thinning away.",
  options: [
    { name: "`preset`", type: "`SwashPreset`", def: "`'dust'`", desc: "Set it to `'puff'`." },
    { name: "`grain`", type: "`number`", def: "`3.5`", desc: "Grain size in px. Raised automatically past about 5000 grains per burst." },
    { name: "`duration`", type: "`number`", def: "`1500`", desc: "Full effect length in ms." },
    { name: "`origin`", type: "`'left' | 'right' | 'top' | 'bottom' | 'center' | { x, y }`", def: "`none`", desc: "Where the cloud starts. Without it the grains billow left to right." },
    { name: "`direction`", type: "`'out' | 'in'`", def: "`'out'`", desc: "`'in'` condenses the smoke back into the view. Use `FlintIn` for that." },
    { name: "`field`", type: "`'cascade'`", def: "`none`", desc: "Replaces the native delay with a diagonal wave, for lists and full screens." },
    { name: "`rows`", type: "`number[]`", def: "`none`", desc: "Row boundaries in local Y used by `field: 'cascade'`." },
  ],
  practices: [
    { kind: "do", text: "Use it for soft, forgiving removals: a reminder, a saved search, a draft nobody needs." },
    { kind: "do", text: "Keep grain near 3.5 px so the cloud reads as smoke rather than confetti." },
    { kind: "dont", text: "Avoid it on destructive confirmations, the smoke reads as gentle and reversible." },
    { kind: "do", text: "Give it a plain background, the low-alpha grains need contrast behind them." },
    { kind: "do", text: "Reduced motion is handled by the library itself: the effect is skipped and the promise resolves at once, so keep your state update after the `await`." },
  ],
}
