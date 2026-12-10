import type { EffectExample } from "./types";

export const effectSink: EffectExample = {
  group: "Entrances",
  slug: "sink",
  name: "Sink",
  tagline: "Floats up from below and cushions into place.",
  options: [
    { name: "`preset`", type: "`SwashPreset`", def: "`'dust'`", desc: "Set it to `'sink'`. Any exit preset also works as an entrance." },
    { name: "`grain`", type: "`number`", def: "`3`", desc: "Grain size in px. Raised automatically past about 5000 grains per burst." },
    { name: "`duration`", type: "`number`", def: "`1500`", desc: "Full effect length in ms; omit it for 1500. Entrances read better around 1200." },
    { name: "`origin`", type: "`'left' | 'right' | 'top' | 'bottom' | 'center' | { x, y }`", def: "`none`", desc: "Where the rise starts. Without it rows arrive bottom first." },
    { name: "`direction`", type: "`'out' | 'in'`", def: "`'in'`", desc: "`FlintIn` always plays `in`. With `useFlint`, `'out'` takes the view apart with this preset instead." },
    { name: "`play`", type: "`boolean`", def: "`true`", desc: "`FlintIn` only. Plays on mount; flip it from false to true to play later." },
    { name: "`onArrive`", type: "`() => void`", def: "`none`", desc: "`FlintIn` only. Called once the real view is visible." },
    { name: "`field`", type: "`'cascade'`", def: "`none`", desc: "Replaces the native delay with a diagonal wave, for lists and full screens." },
  ],
  practices: [
    { kind: "do", text: "Use it for arrivals from a queue: a new message, a logged set, the next card in a feed." },
    { kind: "do", text: "Set `field=\"cascade\"` on the list so the rise reads as one wave." },
    { kind: "dont", text: "Avoid it at the very bottom of the screen, the rise starts below the view." },
    { kind: "do", text: "1000 to 1400 ms keeps the cushion soft without stalling the next action." },
    { kind: "do", text: "With reduced motion the view simply appears." },
  ],
}
