import type { EffectExample } from "./types";

export const effectCrumble: EffectExample = {
  group: "Exits",
  slug: "crumble",
  name: "Crumble",
  tagline: "Breaks into heavy chunks that let go from the top down, tumble, and squash as they land.",
  options: [
    { name: "`preset`", type: "`SwashPreset`", def: "`'dust'`", desc: "Set it to `'crumble'`." },
    { name: "`grain`", type: "`number`", def: "`5`", desc: "Grain size in px. Chunks want to stay big: 4 to 6 px reads as debris, under 3 px it turns into sand." },
    { name: "`duration`", type: "`number`", def: "`1500`", desc: "Full effect length in ms." },
    { name: "`origin`", type: "`'left' | 'right' | 'top' | 'bottom' | 'center' | { x, y }`", def: "`none`", desc: "Where the break starts. Without it the top edge gives way first and the sides scatter." },
    { name: "`direction`", type: "`'out' | 'in'`", def: "`'out'`", desc: "`'in'` piles the chunks back into place." },
    { name: "`field`", type: "`'cascade'`", def: "`none`", desc: "Replaces the native delay with a diagonal wave, for lists and full screens." },
  ],
  practices: [
    { kind: "do", text: "Use it where the removal should feel heavy: demolishing a layout, discarding a draft, dropping a whole board." },
    { kind: "do", text: "Keep grain at 4 to 6 px, the chunk is the point; small grain loses the debris look." },
    { kind: "dont", text: "Avoid it on one-line rows, a single chunk reads as a glitch rather than a collapse." },
    { kind: "do", text: "Give it room below and 1200 to 1800 ms, chunks need distance to tumble." },
    { kind: "do", text: "Reduced motion is handled by the library itself: the effect is skipped and the promise resolves at once, so keep your state update after the `await`." },
  ],
}
