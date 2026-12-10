import type { EffectExample } from "./types";

export const effectZap: EffectExample = {
  group: "Special",
  slug: "zap",
  name: "Zap",
  tagline: "Sparks out in stepped scan lines, flickering as it goes.",
  options: [
    { name: "`preset`", type: "`SwashPreset`", def: "`'dust'`", desc: "Set it to `'zap'`." },
    { name: "`grain`", type: "`number`", def: "`3`", desc: "Grain size in px. Raised automatically past about 5000 grains per burst." },
    { name: "`duration`", type: "`number`", def: "`1500`", desc: "Full effect length in ms; omit it for 1500. Short is right, the flicker runs on a fixed step grid: 1100 lands well." },
    { name: "`origin`", type: "`'left' | 'right' | 'top' | 'bottom' | 'center' | { x, y }`", def: "`none`", desc: "Where the discharge starts. Without it the rows scan from the top." },
    { name: "`direction`", type: "`'out' | 'in'`", def: "`'out'`", desc: "`'in'` reassembles the view along the same steps." },
    { name: "`n`", type: "`[number]`", def: "`[1]`", desc: "Flicker, 0.4 to 2. More steps per grain reads as a hotter discharge." },
    { name: "`field`", type: "`'cascade'`", def: "`none`", desc: "Replaces the native delay with a diagonal wave, for lists and full screens." },
  ],
  practices: [
    { kind: "do", text: "Use it for energy and faults: a build landing, a failed check, a battery event." },
    { kind: "do", text: "Keep it under about 1200 ms, the stepped grid loses its snap when stretched." },
    { kind: "dont", text: "Avoid it for calm editorial surfaces, the flicker pulls the eye." },
    { kind: "do", text: "Colorful, saturated views flicker best because the tint follows the view's own hue." },
    { kind: "do", text: "Reduced motion is handled by the library itself: the effect is skipped and the promise resolves at once, so keep your state update after the `await`." },
  ],
}
