import type { EffectExample } from "./types";

export const effectFizz: EffectExample = {
  group: "Casual",
  slug: "fizz",
  name: "Fizz",
  tagline: "Jitters in place like carbonation, then pops upward and blinks out.",
  options: [
    { name: "`preset`", type: "`SwashPreset`", def: "`'dust'`", desc: "Set it to `'fizz'`." },
    { name: "`grain`", type: "`number`", def: "`3`", desc: "Grain size in px. 2 to 4 px keeps the bubbles tight." },
    { name: "`duration`", type: "`number`", def: "`1500`", desc: "Full effect length in ms; omit it for 1500. Fizz is short by nature: 800 to 1200." },
    { name: "`origin`", type: "`'left' | 'right' | 'top' | 'bottom' | 'center' | { x, y }`", def: "`none`", desc: "Where the reaction starts. Without it the whole view fizzes in random order." },
    { name: "`direction`", type: "`'out' | 'in'`", def: "`'out'`", desc: "`'in'` settles the view back down from above." },
    { name: "`field`", type: "`'cascade'`", def: "`none`", desc: "Replaces the native delay with a diagonal wave, for lists and full screens." },
  ],
  practices: [
    { kind: "do", text: "Use it for light, fun clears: emptying a glass, a tab that expires, a bottle open, a party reminder." },
    { kind: "do", text: "Keep it short, the jitter is playful for a second and irritating after two." },
    { kind: "dont", text: "Avoid it on views with fine text, the shake reads as a rendering glitch on small type." },
    { kind: "do", text: "Pairs well with a sound cue if the app already has one: the visual shimmers, the sound is what sells the carbonation." },
    { kind: "do", text: "Reduced motion is handled by the library itself: the effect is skipped and the promise resolves at once, so keep your state update after the `await`." },
  ],
}
