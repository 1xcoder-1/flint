import type { EffectExample } from "./types";

export const effectSnap: EffectExample = {
  group: "Gestures",
  slug: "snap",
  name: "Snap",
  tagline: "Bursts outward from the exact point you touched.",
  options: [
    { name: "`preset`", type: "`SwashPreset`", def: "`'dust'`", desc: "Set it to `'snap'`." },
    { name: "`origin`", type: "`'left' | 'right' | 'top' | 'bottom' | 'center' | { x, y }`", def: "`'center'`", desc: "The burst point. Pass the touch point: `{ x: e.nativeEvent.locationX, y: e.nativeEvent.locationY }`." },
    { name: "`n`", type: "`[push]`", def: "`[1]`", desc: "Push strength multiplier. 0.6 is a gentle pop, 1.6 a blast." },
    { name: "`grain`", type: "`number`", def: "`3`", desc: "Grain size in px. Raised automatically past about 5000 grains per burst." },
    { name: "`duration`", type: "`number`", def: "`1500`", desc: "Full effect length in ms." },
    { name: "`direction`", type: "`'out' | 'in'`", def: "`'out'`", desc: "`'in'` plays it backwards as an entrance. Use `FlintIn` for that." },
    { name: "`field`", type: "`'cascade'`", def: "`none`", desc: "Replaces the native delay with a diagonal wave, for lists and full screens." },
  ],
  practices: [
    { kind: "do", text: "Use it for tap to dismiss: tags, chips, toasts and cards the user taps directly." },
    { kind: "do", text: "Always pass the touch point as origin, otherwise it bursts from the center." },
    { kind: "do", text: "Tune the push with `n: [push]`: 0.6 for small chips, 1.6 for hero cards." },
    { kind: "dont", text: "Do not trigger it from a separate button, the burst point would make no sense." },
    { kind: "do", text: "Reduced motion is handled by the library itself: the effect is skipped and the promise resolves at once, so keep your state update after the `await`." },
  ],
}
