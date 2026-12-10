import type { EffectExample } from "./types";

export const effectSparkle: EffectExample = {
  group: "Entrances",
  slug: "sparkle",
  name: "Sparkle",
  tagline: "Twinkles into place grain by grain, each on its own beat.",
  options: [
    { name: "`preset`", type: "`SwashPreset`", def: "`'dust'`", desc: "Set it to `'sparkle'`. Any exit preset also works as an entrance." },
    { name: "`grain`", type: "`number`", def: "`2.5`", desc: "Grain size in px. Small grains twinkle, large ones pop." },
    { name: "`duration`", type: "`number`", def: "`1500`", desc: "Full effect length in ms; omit it for 1500. Entrances read better around 1200." },
    { name: "`origin`", type: "`'left' | 'right' | 'top' | 'bottom' | 'center' | { x, y }`", def: "`none`", desc: "Where the cloud sits. Without it grains twinkle in on their own random beats." },
    { name: "`direction`", type: "`'out' | 'in'`", def: "`'in'`", desc: "`FlintIn` always plays `in`. With `useFlint`, `'out'` takes the view apart with this preset instead." },
    { name: "`play`", type: "`boolean`", def: "`true`", desc: "`FlintIn` only. Plays on mount; flip it from false to true to play later." },
    { name: "`onArrive`", type: "`() => void`", def: "`none`", desc: "`FlintIn` only. Called once the real view is visible." },
    { name: "`field`", type: "`'cascade'`", def: "`none`", desc: "Replaces the native delay with a diagonal wave, for lists and full screens." },
  ],
  practices: [
    { kind: "do", text: "Use it for rewards and reveals: an unlocked badge, a new release, a surprise card." },
    { kind: "do", text: "Keep grain between 2 and 3 px, the twinkle needs many small grains." },
    { kind: "dont", text: "Avoid it for dense text bodies, the flicker fights reading." },
    { kind: "do", text: "Give it a dark or mid background so each spark reads." },
    { kind: "do", text: "With reduced motion the view simply appears." },
  ],
}
