import type { EffectExample } from "./types";

export const effectPeel: EffectExample = {
  group: "Casual",
  slug: "peel",
  name: "Peel",
  tagline: "Peels off from the corner like a sticker, then flies away.",
  options: [
    { name: "`grain`", type: "`number`", def: "`3`", desc: "Grain size in px. Raised automatically past about 5000 grains per burst." },
    { name: "`duration`", type: "`number`", def: "`1900`", desc: "Full automatic peel length in ms." },
    { name: "`origin`", type: "`'left' | 'right' | 'top' | 'bottom'`", def: "`'bottom'` in the playground", desc: "Selects which edge the playground's automatic peel opens from. Omit it to use the preset's bottom-right corner." },
    { name: "`preset`", type: "`SwashPreset`", def: "`'dust'`", desc: "`flint({ preset: 'peel' })` peels from the bottom-right corner unless an origin is provided." },
    { name: "`direction`", type: "`'out' | 'in'`", def: "`'out'`", desc: "Auto mode: `'in'` sticks the sticker back on." },
  ],
  practices: [
    { kind: "do", text: "Made for stickers, badges and coupons: anything that should feel like paper." },
    { kind: "do", text: "Set `origin` to choose which edge the fold opens from." },
    { kind: "dont", text: "Avoid it on views with a transparent background, the back of the sticker is a plain paper color." },
    { kind: "do", text: "Reduced motion is handled by the library itself: the effect is skipped and the promise resolves at once, so keep your state update after the `await`." },
  ],
}
