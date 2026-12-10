import type { EffectExample } from "./types";

export const effectAsh: EffectExample = {
  group: "Exits",
  slug: "ash",
  name: "Ash",
  tagline: "Flakes let go on their own beat and flutter down, swaying wider as they fall."
  ,
  options: [
    { name: "`preset`", type: "`SwashPreset`", def: "`'dust'`", desc: "Set it to `'ash'`." },
    { name: "`grain`", type: "`number`", def: "`3.5`", desc: "Grain size in px. Raised automatically past about 5000 grains per burst." },
    { name: "`duration`", type: "`number`", def: "`1500`", desc: "Full effect length in ms. Ash falls slow on purpose: 1300 to 1800." },
    { name: "`origin`", type: "`'left' | 'right' | 'top' | 'bottom' | 'center' | { x, y }`", def: "`none`", desc: "Where the cooling starts. Without it flakes let go in loose left-to-right order." },
    { name: "`direction`", type: "`'out' | 'in'`", def: "`'out'`", desc: "`'in'` the flakes rise back up and re-form the view." },
    { name: "`field`", type: "`'cascade'`", def: "`none`", desc: "Replaces the native delay with a diagonal wave, for lists and full screens." },
  ],
  practices: [
    { kind: "do", text: "Use it for things that ended a while ago: expired stories, stale drafts, an archived thread." },
    { kind: "do", text: "Ash is ember's epilogue: pair an ember exit with an ash entrance to say the same thing twice, calmly." },
    { kind: "dont", text: "Avoid it for urgent flow actions, the pale fall reads as decay, not as progress." },
    { kind: "do", text: "Give it room below the view; the flakes land under where it was." },
    { kind: "do", text: "Reduced motion is handled by the library itself: the effect is skipped and the promise resolves at once, so keep your state update after the `await`." },
  ],
}
