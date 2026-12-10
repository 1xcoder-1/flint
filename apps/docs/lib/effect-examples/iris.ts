import type { EffectExample } from "./types";

export const effectIris: EffectExample = {
  group: "Special",
  slug: "iris",
  name: "Iris",
  tagline: "A bright aperture closes over the view, ring out from the point you touched.",
  options: [
    { name: "`preset`", type: "`SwashPreset`", def: "`'dust'`", desc: "Set it to `'iris'`." },
    { name: "`grain`", type: "`number`", def: "`3`", desc: "Grain size in px. Raised automatically past about 5000 grains per burst." },
    { name: "`duration`", type: "`number`", def: "`1500`", desc: "Full effect length in ms; omit it for 1500. The ring needs 1000 to 1500 to stay legible." },
    { name: "`origin`", type: "`'left' | 'right' | 'top' | 'bottom' | 'center' | { x, y }`", def: "`center`", desc: "Where the aperture starts. Pass the pointer position for a real focus point." },
    { name: "`direction`", type: "`'out' | 'in'`", def: "`'out'`", desc: "`'in'` opens the ring outward and settles the view behind it." },
    { name: "`field`", type: "`'cascade'`", def: "`none`", desc: "Replaces the native delay with a diagonal wave, for lists and full screens." },
  ],
  practices: [
    { kind: "do", text: "Use it where focus is the point: closing a photo, ending a camera view, dismissing a full-screen detail." },
    { kind: "do", text: "Always pass the touch point as `origin`, an aperture from the corner is only half the effect." },
    { kind: "dont", text: "Avoid it on small chips, the ring has no room to travel and the glow reads as noise." },
    { kind: "do", text: "The rim is tinted from the view, colorful images glow best." },
    { kind: "do", text: "Reduced motion is handled by the library itself: the effect is skipped and the promise resolves at once, so keep your state update after the `await`." },
  ],
}
