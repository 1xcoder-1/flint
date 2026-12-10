import type { EffectExample } from "./types";

export const effectPhosphor: EffectExample = {
  group: "Special",
  slug: "phosphor",
  name: "Phosphor",
  tagline: "A CRT turned off: picture to line, line to dot, the dot flashes and dies."
  ,
  options: [
    { name: "`preset`", type: "`SwashPreset`", def: "`'dust'`", desc: "Set it to `'phosphor'`." },
    { name: "`grain`", type: "`number`", def: "`3`", desc: "Grain size in px. Fine grain keeps the collapsed line crisp." },
    { name: "`duration`", type: "`number`", def: "`1500`", desc: "Full effect length in ms; omit it for 1500. Power-down is quick: 800 to 1300." },
    { name: "`origin`", type: "`'left' | 'right' | 'top' | 'bottom' | 'center' | { x, y }`", def: "`'center'`", desc: "The row the view collapses onto. Touch at the bottom and it shuts like an old screen standing up." },
    { name: "`n`", type: "`[number]`", def: "`[1]`", desc: "Glow of the burnt-off line, 0.4 to 2. Above 1 it blooms before it dies." },
    { name: "`direction`", type: "`'out' | 'in'`", def: "`'out'`", desc: "`'in'` powers on: the line splits back into the whole view." },
    { name: "`field`", type: "`'cascade'`", def: "`none`", desc: "Replaces the collapse order with a diagonal wave: the rows still stack on `origin`'s Y, but they let go in a sweep instead of from the line outward." },
  ],
  practices: [
    { kind: "do", text: "Use it where the retro meter is the joke and the point: terminals, emulators, away-keyboards, an ignition switch." },
    { kind: "do", text: "It collapses rows toward `origin`'s Y, so a full-section power-off needs the line inside the section." },
    { kind: "dont", text: "Avoid it on short views; a two-line card has no picture tube to shut." },
    { kind: "do", text: "Follow it with a real CRT-on `direction: 'in'` when the user wakes the screen back up." },
    { kind: "do", text: "Reduced motion is handled by the library itself: the effect is skipped and the promise resolves at once, so keep your state update after the `await`." },
  ],
}
