import type { EffectExample } from "./types";

export const effectWeave: EffectExample = {
  group: "Entrances",
  slug: "weave",
  name: "Weave",
  tagline: "Odd rows slide in from the right, even rows from the left, and pull tight."
  ,
  options: [
    { name: "`preset`", type: "`SwashPreset`", def: "`'dust'`", desc: "Set it to `'weave'`. Any exit preset also works as an entrance." },
    { name: "`grain`", type: "`number`", def: "`3`", desc: "Grain size in px. The row pitch is the thread: 2.5 to 4 px." },
    { name: "`duration`", type: "`number`", def: "`1500`", desc: "Full effect length in ms; omit it for 1500. Entrances read better around 1200." },
    { name: "`origin`", type: "`'left' | 'right' | 'top' | 'bottom' | 'center' | { x, y }`", def: "`none`", desc: "Where the weaving starts. Without it the top rows are laid first." },
    { name: "`direction`", type: "`'out' | 'in'`", def: "`'in'`", desc: "`FlintIn` always plays `in`. With `useFlint`, `'out'` takes the view apart with this preset instead." },
    { name: "`play`", type: "`boolean`", def: "`true`", desc: "`FlintIn` only. Plays on mount; flip it from false to true to play later." },
    { name: "`onArrive`", type: "`() => void`", def: "`none`", desc: "`FlintIn` only. Called once the real view is visible." },
    { name: "`field`", type: "`'cascade'`", def: "`none`", desc: "Replaces the native delay with a diagonal wave, for lists and full screens." },
  ],
  practices: [
    { kind: "do", text: "Made for textile, pattern and craft moments: a theme applied, a template generated, a cover woven." },
    { kind: "do", text: "Give the rows some height: the crossing threads are the animation, and they need at least 6 to 8 rows." },
    { kind: "dont", text: "Avoid it on dense text blocks; the half-rows overtaking each other fights reading." },
    { kind: "do", text: "Larger grain turns threads into slats: use 5 to 6 px for a beach mat, not a seam of silk." },
    { kind: "do", text: "With reduced motion the view simply appears." },
  ],
}
