import type { EffectExample } from "./types";

export const effectPixel: EffectExample = {
  group: "Exits",
  slug: "pixel",
  name: "Pixel",
  tagline: "A blocky, stepped collapse for retro and game UIs.",
  options: [
    { name: "`preset`", type: "`SwashPreset`", def: "`'dust'`", desc: "Set it to `'pixel'`." },
    { name: "`grain`", type: "`number`", def: "`7`", desc: "Grain size in px. Raised automatically past about 5000 grains per burst." },
    { name: "`duration`", type: "`number`", def: "`1500`", desc: "Full effect length in ms." },
    { name: "`origin`", type: "`'left' | 'right' | 'top' | 'bottom' | 'center' | { x, y }`", def: "`none`", desc: "Where the collapse starts. Without it blocks fall in random order." },
    { name: "`direction`", type: "`'out' | 'in'`", def: "`'out'`", desc: "`'in'` plays it backwards as an entrance. Use `FlintIn` for that." },
    { name: "`field`", type: "`'cascade'`", def: "`none`", desc: "Replaces the native delay with a diagonal wave, for lists and full screens." },
    { name: "`rows`", type: "`number[]`", def: "`none`", desc: "Row boundaries in local Y used by `field: 'cascade'`: rows leave one after the other." },
  ],
  practices: [
    { kind: "do", text: "Made for games, retro skins and playful UIs: level cleared, enemy down, coin collected." },
    { kind: "do", text: "Use a larger grain (6 to 10 px). The stepped motion needs visible blocks." },
    { kind: "dont", text: "Avoid it on photos in a calm interface, it reads as a rendering bug there." },
    { kind: "do", text: "Short durations (800 to 1200 ms) suit the stepped timing." },
    { kind: "do", text: "Reduced motion is handled by the library itself: the effect is skipped and the promise resolves at once, so keep your state update after the `await`." },
  ],
}
