import type { EffectExample } from "./types";

export const effectDew: EffectExample = {
  group: "Entrances",
  slug: "dew",
  name: "Dew",
  tagline: "Beads swell from nothing and merge into each other, wet, before the surface settles."
  ,
  options: [
    { name: "`preset`", type: "`SwashPreset`", def: "`'dust'`", desc: "Set it to `'dew'`. Any exit preset also works as an entrance." },
    { name: "`grain`", type: "`number`", def: "`3`", desc: "Grain size in px. Beads form better at 2.5 to 3.5 px." },
    { name: "`duration`", type: "`number`", def: "`1500`", desc: "Full effect length in ms; omit it for 1500. Entrances read better around 1200." },
    { name: "`origin`", type: "`'left' | 'right' | 'top' | 'bottom' | 'center' | { x, y }`", def: "`none`", desc: "Condensation is deliberately order-less; an origin only re-orders the random beats." },
    { name: "`direction`", type: "`'out' | 'in'`", def: "`'in'`", desc: "`FlintIn` always plays `in`. With `useFlint`, `'out'` takes the view apart with this preset instead." },
    { name: "`play`", type: "`boolean`", def: "`true`", desc: "`FlintIn` only. Plays on mount; flip it from false to true to play later." },
    { name: "`onArrive`", type: "`() => void`", def: "`none`", desc: "`FlintIn` only. Called once the real view is visible." },
    { name: "`field`", type: "`'cascade'`", def: "`none`", desc: "Replaces the native delay with a diagonal wave, for lists and full screens." },
  ],
  practices: [
    { kind: "do", text: "Use it for calm surfaces: weather, sleep, focus modes, anything that should arrive wet rather than loud." },
    { kind: "do", text: "The random beat is the whole effect; do not stack an extra stagger on top of it." },
    { kind: "dont", text: "Avoid it on narrow pills, too few beads form to read as dew." },
    { kind: "do", text: "Pair it with `evaporate` as the exit: the same surface drying and beading reads as one system." },
    { kind: "do", text: "With reduced motion the view simply appears." },
  ],
}
