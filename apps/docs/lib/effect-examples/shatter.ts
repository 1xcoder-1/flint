import type { EffectExample } from "./types";

export const effectShatter: EffectExample = {
  group: "Exits",
  slug: "shatter",
  name: "Shatter",
  tagline: "Glass shards break away from the point of impact.",
  options: [
    { name: "`preset`", type: "`SwashPreset`", def: "`'dust'`", desc: "Set it to `'shatter'`." },
    { name: "`origin`", type: "`'left' | 'right' | 'top' | 'bottom' | 'center' | { x, y }`", def: "`'center'`", desc: "Impact point. Pass the touch point (local coords) so the cracks start under the finger." },
    { name: "`n`", type: "`[shards]`", def: "`[220]`", desc: "Target shard count, clamped to 60..400. More shards read as tempered glass." },
    { name: "`velocity`", type: "`{ x, y }`", def: "`none`", desc: "Adds 30% of a swipe velocity (px/s) to every shard launch." },
    { name: "`duration`", type: "`number`", def: "`1500`", desc: "Full effect length in ms. Shards fall with real gravity, so short durations keep them on screen." },
    { name: "`direction`", type: "`'out' | 'in'`", def: "`'out'`", desc: "`'in'` plays the timeline backwards: the shards fly back and lock into the exact view." },
  ],
  practices: [
    { kind: "do", text: "Use it for hard failures and irreversible breaks: wrong passcode, declined payment, broken link." },
    { kind: "do", text: "Pass the touch point as origin, cracks starting under the finger sell the impact." },
    { kind: "do", text: "Keep 120 to 260 shards on cards. 400 is for full width media." },
    { kind: "dont", text: "Do not use it for frequent actions, the flash and the gravity get tiring." },
    { kind: "do", text: "Reduced motion is handled by the library itself: the effect is skipped and the promise resolves at once, so keep your state update after the `await`." },
  ],
}
