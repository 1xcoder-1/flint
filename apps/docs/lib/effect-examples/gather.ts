import type { EffectExample } from "./types";

export const effectGather: EffectExample = {
  group: "Entrances",
  slug: "gather",
  name: "Gather",
  tagline: "Grains converge from a loose cloud into the view.",
  options: [
    { name: "`preset`", type: "`SwashPreset`", def: "`'dust'`", desc: "Set it to `'gather'`. Any exit preset also works as an entrance." },
    { name: "`grain`", type: "`number`", def: "`3`", desc: "Grain size in px. Raised automatically past about 5000 grains per burst." },
    { name: "`duration`", type: "`number`", def: "`1500`", desc: "Full effect length in ms; omit it for 1500. Entrances read better around 1200." },
    { name: "`origin`", type: "`'left' | 'right' | 'top' | 'bottom' | 'center' | { x, y }`", def: "`none`", desc: "Where the view starts to assemble. Without it the variant uses its own order." },
    { name: "`direction`", type: "`'out' | 'in'`", def: "`'in'`", desc: "`FlintIn` always plays `in`. With `useFlint`, `'out'` takes the view apart with this preset instead." },
    { name: "`play`", type: "`boolean`", def: "`true`", desc: "`FlintIn` only. Plays on mount; flip it from false to true to play later." },
    { name: "`onArrive`", type: "`() => void`", def: "`none`", desc: "`FlintIn` only. Called once the real view is visible." },
    { name: "`field`", type: "`'cascade'`", def: "`none`", desc: "Replaces the native delay with a diagonal wave, for lists and full screens." },
  ],
  practices: [
    { kind: "do", text: "Use it for arrivals that deserve attention: a new message, a match, an unlocked reward." },
    { kind: "do", text: "Wrap the new view in `<FlintIn preset=\"gather\">`: it plays on mount and hands the real view back underneath the settled grains." },
    { kind: "dont", text: "Do not gather a whole long list at once; entrance the first rows and let the rest appear plainly." },
    { kind: "do", text: "With reduced motion the view simply appears." },
  ],
}
