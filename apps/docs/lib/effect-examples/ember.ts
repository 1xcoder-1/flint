import type { EffectExample } from "./types";

export const effectEmber: EffectExample = {
  group: "Exits",
  slug: "ember",
  name: "Ember",
  tagline: "A grass fire: the bottom row ignites first and embers ride the updraft straight up.",
  options: [
    { name: "`preset`", type: "`SwashPreset`", def: "`'dust'`", desc: "Set it to `'ember'`." },
    { name: "`grain`", type: "`number`", def: "`3`", desc: "Grain size in px. Raised automatically past about 5000 grains per burst." },
    { name: "`duration`", type: "`number`", def: "`1500`", desc: "Full effect length in ms." },
    { name: "`origin`", type: "`'left' | 'right' | 'top' | 'bottom' | 'center' | { x, y }`", def: "`none`", desc: "Where the burn starts. Without it the bottom row ignites first and the front climbs." },
    { name: "`direction`", type: "`'out' | 'in'`", def: "`'out'`", desc: "`'in'` plays it backwards as an entrance. Use `FlintIn` for that." },
    { name: "`field`", type: "`'cascade'`", def: "`none`", desc: "Replaces the native delay with a diagonal wave, for lists and full screens." },
    { name: "`rows`", type: "`number[]`", def: "`none`", desc: "Row boundaries in local Y used by `field: 'cascade'`: rows leave one after the other." },
  ],
  practices: [
    { kind: "do", text: "Use it for permanent removals with a bit of drama: burn after reading, discard a draft, revoke a key." },
    { kind: "do", text: "Sparks are tinted by the dominant color of the view, colorful views glow best." },
    { kind: "dont", text: "Do not use it for routine actions like marking as read, it reads as destructive." },
    { kind: "do", text: "Reduced motion is handled by the library itself: the effect is skipped and the promise resolves at once, so keep your state update after the `await`." },
  ],
}
