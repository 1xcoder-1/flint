import type { EffectExample } from "./types";

export const effectShred: EffectExample = {
  group: "Exits",
  slug: "shred",
  name: "Shred",
  tagline: "Cuts into vertical strips that strip off the top and fall away.",
  options: [
    { name: "`preset`", type: "`SwashPreset`", def: "`'dust'`", desc: "Set it to `'shred'`." },
    { name: "`grain`", type: "`number`", def: "`4`", desc: "Grain size in px, which is also the strip width. 4 to 6 px keeps strips readable." },
    { name: "`duration`", type: "`number`", def: "`1500`", desc: "Full effect length in ms; omit it for 1500. Strips read best between 1100 and 1600." },
    { name: "`origin`", type: "`'left' | 'right' | 'top' | 'bottom' | 'center' | { x, y }`", def: "`none`", desc: "Which edge the strips start from. Without it they tear left to right." },
    { name: "`direction`", type: "`'out' | 'in'`", def: "`'out'`", desc: "`'in'` feeds the strips back up into place." },
    { name: "`field`", type: "`'cascade'`", def: "`none`", desc: "Replaces the native delay with a diagonal wave, for lists and full screens." },
  ],
  practices: [
    { kind: "do", text: "Made for paper: documents, contracts, receipts, anything that ends up shredded for real." },
    { kind: "do", text: "Wide views read best, strips need width to look like strips." },
    { kind: "dont", text: "Avoid it on narrow pills and chips, one strip wide is not a shred." },
    { kind: "do", text: "Keep strips vertical by leaving `origin` alone; a vertical origin tilts the tear." },
    { kind: "do", text: "Reduced motion is handled by the library itself: the effect is skipped and the promise resolves at once, so keep your state update after the `await`." },
  ],
}
