import type { EffectExample } from "./types";

export const effectCrush: EffectExample = {
  group: "Exits",
  slug: "crush",
  name: "Crush",
  tagline: "Presses the view inward and down until it folds into the floor line.",
  options: [
    { name: "`preset`", type: "`SwashPreset`", def: "`'dust'`", desc: "Set it to `'crush'`." },
    { name: "`grain`", type: "`number`", def: "`3`", desc: "Grain size in px. Raised automatically past about 5000 grains per burst." },
    { name: "`duration`", type: "`number`", def: "`1500`", desc: "Full effect length in ms. The press accelerates, so short durations feel heavy." },
    { name: "`origin`", type: "`'left' | 'right' | 'top' | 'bottom' | 'center' | { x, y }`", def: "`none`", desc: "Which side is pressed first. The grains always end in the bottom line." },
    { name: "`direction`", type: "`'out' | 'in'`", def: "`'out'`", desc: "`'in'` pops the view back up out of the floor." },
    { name: "`field`", type: "`'cascade'`", def: "`none`", desc: "Replaces the native delay with a diagonal wave, for lists and full screens." },
  ],
  practices: [
    { kind: "do", text: "Use it for bulk, unglamorous cleanups: archived projects, old exports, compiled artefacts." },
    { kind: "do", text: "Leave room below the view, the grains finish under it." },
    { kind: "dont", text: "Avoid it in tight toolbars, the whole press needs vertical space to read." },
    { kind: "do", text: "Pair it with a counter, the crush is a good beat for \"one of twelve gone\"." },
    { kind: "do", text: "Reduced motion is handled by the library itself: the effect is skipped and the promise resolves at once, so keep your state update after the `await`." },
  ],
}
