import type { EffectExample } from "./types";

export const effectMelt: EffectExample = {
  group: "Casual",
  slug: "melt",
  name: "Melt",
  tagline: "Melts down in drips, like wax under a lamp.",
  options: [
    { name: "`preset`", type: "`SwashPreset`", def: "`'dust'`", desc: "Set it to `'melt'`." },
    { name: "`grain`", type: "`number`", def: "`3`", desc: "Grain size in px. Raised automatically past about 5000 grains per burst." },
    { name: "`duration`", type: "`number`", def: "`1800`", desc: "Full effect length in ms; omit it for 1800. Drips need time: 1500 to 2500 reads best." },
    { name: "`direction`", type: "`'out' | 'in'`", def: "`'out'`", desc: "`'in'` drips up and solidifies into the view." },
  ],
  practices: [
    { kind: "do", text: "Use it for playful or seasonal removals: weather alerts, ice, wax, expiring offers." },
    { kind: "do", text: "Give it room below the view and 1500 to 2500 ms, drips merge and pinch off as they fall." },
    { kind: "dont", text: "Avoid it on small chips, the gooey layer needs some height to form drips." },
    { kind: "do", text: "Colorful, flat views melt best, fine text blurs into the liquid." },
    { kind: "do", text: "Reduced motion is handled by the library itself: the effect is skipped and the promise resolves at once, so keep your state update after the `await`." },
  ],
}
