import type { EffectExample } from "./types";

export const effectBlinds: EffectExample = {
  group: "Special",
  slug: "blinds",
  name: "Blinds",
  tagline: "Rolls up slat by slat, each row turning over with a shade edge.",
  options: [
    { name: "`preset`", type: "`SwashPreset`", def: "`'dust'`", desc: "Set it to `'blinds'`." },
    { name: "`grain`", type: "`number`", def: "`4`", desc: "Grain size in px. Grain height is the slat height, so 4 to 7 px reads best." },
    { name: "`duration`", type: "`number`", def: "`1500`", desc: "Full effect length in ms; omit it for 1500. The row stagger is fixed, so 1100 is the sweet spot and stretching it only adds dead time." },
    { name: "`direction`", type: "`'out' | 'in'`", def: "`'out'`", desc: "`'in'` rolls the slats open from the top instead." },
    { name: "`n`", type: "`[number]`", def: "`[1]`", desc: "Stagger between rows, 0.3 to 1.5. Below 1 the slats go together and stop reading as blinds." },
    { name: "`field`", type: "`'cascade'`", def: "`none`", desc: "Replaces the row order with a diagonal wave, for grids and full screens. It takes over the delay `n` tunes, so the two are alternatives." },
  ],
  practices: [
    { kind: "do", text: "Use it on window-shaped views: a photo, a video poster, a room or a studio panel." },
    { kind: "do", text: "Keep grain near 5 px so the slat and the gap stay distinct." },
    { kind: "dont", text: "Blinds ignores `origin`, the row order is the effect. Use `field` if a grid needs a wave instead." },
    { kind: "dont", text: "Do not use it on a view shorter than about 80 px, two slats is not a blind." },
    { kind: "do", text: "Leave the row order alone unless the view is a grid, `field: 'cascade'` fights the slat metaphor and replaces the delay `n` tunes." },
    { kind: "do", text: "Reduced motion is handled by the library itself: the effect is skipped and the promise resolves at once, so keep your state update after the `await`." },
  ],
}
