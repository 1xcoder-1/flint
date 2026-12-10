import type { EffectExample } from "./types";

export const effectBloom: EffectExample = {
  group: "Entrances",
  slug: "bloom",
  name: "Bloom",
  tagline: "Swells outward from a tight centre until the view is whole.",
  options: [
    { name: "`preset`", type: "`SwashPreset`", def: "`'dust'`", desc: "Set it to `'bloom'`." },
    { name: "`grain`", type: "`number`", def: "`3`", desc: "Grain size in px. Raised automatically past about 5000 grains per burst." },
    { name: "`duration`", type: "`number`", def: "`1500`", desc: "Full effect length in ms; omit it for 1500. 1000 to 1400 is the whole useful range." },
    { name: "`direction`", type: "`'out' | 'in'`", def: "`'in'`", desc: "`'out'` shrinks the view back into its centre." },
    { name: "`play`", type: "`boolean`", def: "`true`", desc: "`FlintIn` only. Plays on mount; flip it from false to true to play later." },
    { name: "`onArrive`", type: "`() => void`", def: "`none`", desc: "`FlintIn` only. Called once the real view is visible." },
  ],
  practices: [
    { kind: "do", text: "Use it for a reveal that should feel alive: a new product, a garden or season theme, a photo just taken." },
    { kind: "do", text: "Keep it square-ish. A wide view bloomed from the centre covers a lot of distance on the long axis." },
    { kind: "dont", text: "Avoid it for rows and lists, the outward swell fights the reading direction." },
    { kind: "do", text: "Overshoot is part of the recipe, so leave the native timing alone unless the view is large." },
    { kind: "do", text: "With reduced motion the view simply appears." },
  ],
}
