import type { EffectExample } from "./types";

export const effectRain: EffectExample = {
  group: "Entrances",
  slug: "rain",
  name: "Rain",
  tagline: "Grains fall and settle, bottom row first.",
  options: [
    { name: "`preset`", type: "`SwashPreset`", def: "`'dust'`", desc: "Set it to `'rain'`. Any exit preset also works as an entrance." },
    { name: "`grain`", type: "`number`", def: "`3`", desc: "Grain size in px. Raised automatically past about 5000 grains per burst." },
    { name: "`duration`", type: "`number`", def: "`1500`", desc: "Full effect length in ms; omit it for 1500. Entrances read better around 1200." },
    { name: "`origin`", type: "`'left' | 'right' | 'top' | 'bottom' | 'center' | { x, y }`", def: "`none`", desc: "Where the view starts to assemble. Without it the variant uses its own order." },
    { name: "`direction`", type: "`'out' | 'in'`", def: "`'in'`", desc: "`FlintIn` always plays `in`. With `useFlint`, `'out'` takes the view apart with this preset instead." },
    { name: "`play`", type: "`boolean`", def: "`true`", desc: "`FlintIn` only. Plays on mount; flip it from false to true to play later." },
    { name: "`onArrive`", type: "`() => void`", def: "`none`", desc: "`FlintIn` only. Called once the real view is visible." },
    { name: "`field`", type: "`'cascade'`", def: "`none`", desc: "Replaces the native delay with a diagonal wave, for lists and full screens." },
  ],
  practices: [
    { kind: "do", text: "Use it for content that loads in: refreshed feeds, search results, a grid of products." },
    { kind: "do", text: "Set `field=\"cascade\"` on the list so the rows fall in one wave instead of bursting one by one." },
    { kind: "dont", text: "Avoid it for views at the very top of the screen, grains fall from above the view." },
    { kind: "do", text: "1000 to 1400 ms keeps the settle bounce crisp." },
    { kind: "do", text: "With reduced motion the view simply appears." },
  ],
}
