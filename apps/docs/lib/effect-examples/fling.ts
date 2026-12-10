import type { EffectExample } from "./types";

export const effectFling: EffectExample = {
  group: "Gestures",
  slug: "fling",
  name: "Fling",
  tagline: "Follows the velocity of the swipe that threw it away.",
  options: [
    { name: "`preset`", type: "`SwashPreset`", def: "`'dust'`", desc: "Set it to `'fling'`." },
    { name: "`velocity`", type: "`{ x, y }`", def: "`none`", desc: "Release velocity of the swipe in px/s, from your own pointer sample: `{ x: dx / dt * 1000, y: dy / dt * 1000 }`. Sets direction and strength." },
    { name: "`duration`", type: "`number`", def: "`auto`", desc: "Full effect length in ms. Without it, it follows the speed: clamp(1800 - speed * 0.4, 700, 1500)." },
    { name: "`grain`", type: "`number`", def: "`3`", desc: "Grain size in px. Raised automatically past about 5000 grains per burst." },
    { name: "`origin`", type: "`'left' | 'right' | 'top' | 'bottom' | 'center' | { x, y }`", def: "`none`", desc: "Overrides the default order (the leading edge of the swipe leaves first)." },
    { name: "`direction`", type: "`'out' | 'in'`", def: "`'out'`", desc: "`'in'` plays it backwards as an entrance. Use `FlintIn` for that." },
    { name: "`field`", type: "`'cascade'`", def: "`none`", desc: "Replaces the native delay with a diagonal wave, for lists and full screens." },
  ],
  practices: [
    { kind: "do", text: "Use it at the end of a swipe gesture: dismiss a card, triage a mail, reject a match." },
    { kind: "do", text: "Pass the release velocity of the pan gesture, slow swipes drift, fast ones tear apart." },
    { kind: "do", text: "Leave duration out so it follows the speed (700 to 1500 ms)." },
    { kind: "dont", text: "Do not fling below about 300 px/s, spring the card back instead." },
    { kind: "do", text: "Reduced motion is handled by the library itself: the effect is skipped and the promise resolves at once, so keep your state update after the `await`." },
  ],
}
