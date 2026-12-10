import type { EffectExample } from "./types";

export const effectScatter: EffectExample = {
  group: "Exits",
  slug: "scatter",
  name: "Scatter",
  tagline: "Thrown in every direction at once from the point you touched, gravity tidies up at the end."
  ,
  options: [
    { name: "`preset`", type: "`SwashPreset`", def: "`'dust'`", desc: "Set it to `'scatter'`." },
    { name: "`grain`", type: "`number`", def: "`4`", desc: "Grain size in px. Pieces should stay readable: 3 to 5 px." },
    { name: "`duration`", type: "`number`", def: "`1500`", desc: "Full effect length in ms. The arc plus the fall needs the room." },
    { name: "`origin`", type: "`'left' | 'right' | 'top' | 'bottom' | 'center' | { x, y }`", def: "`'center'`", desc: "Where the throw starts from. Pass the touch point so pieces fly away from the finger." },
    { name: "`n`", type: "`[number]`", def: "`[1]`", desc: "Throw strength, 0.5 to 2.5. At 1 the pieces leave a card cleanly; at 2.5 they leave the viewport." },
    { name: "`direction`", type: "`'out' | 'in'`", def: "`'out'`", desc: "`'in'` gathers the pieces back from the four winds into the view." },
  ],
  practices: [
    { kind: "do", text: "Use it for throwing parties and throwing out: lottery numbers, shuffling a deck, tossing a whole list." },
    { kind: "do", text: "Leave margin around the view: pieces fly wide before they fall." },
    { kind: "dont", text: "Do not scatter from the center of a full-screen view, half the pieces start off-frame by accident." },
    { kind: "do", text: "Big grain keeps the tumble readable; below 3 px it is only a spray." },
    { kind: "do", text: "Reduced motion is handled by the library itself: the effect is skipped and the promise resolves at once, so keep your state update after the `await`." },
  ],
}
