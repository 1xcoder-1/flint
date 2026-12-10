import type { EffectExample } from "./types";

export const effectUnfold: EffectExample = {
  group: "Entrances",
  slug: "unfold",
  name: "Unfold",
  tagline: "Opens from a fold line at the bottom, one crease at a time.",
  options: [
    { name: "`preset`", type: "`SwashPreset`", def: "`'dust'`", desc: "Set it to `'unfold'`." },
    { name: "`grain`", type: "`number`", def: "`4`", desc: "Grain size in px. The crease reads best at 3 to 5 px." },
    { name: "`duration`", type: "`number`", def: "`1500`", desc: "Full effect length in ms; omit it for 1500. Entrances read better around 1200." },
    { name: "`direction`", type: "`'out' | 'in'`", def: "`'in'`", desc: "`'out'` folds the view up again along the same crease." },
    { name: "`n`", type: "`[number]`", def: "`[1]`", desc: "Crease strength, 0.2 to 3. The shade held at the fold while the view opens." },
    { name: "`play`", type: "`boolean`", def: "`true`", desc: "`FlintIn` only. Plays on mount; flip it from false to true to play later." },
    { name: "`onArrive`", type: "`() => void`", def: "`none`", desc: "`FlintIn` only. Called once the real view is visible." },
  ],
  practices: [
    { kind: "do", text: "Use it for things that arrive from the archive or the post: a letter, a receipt, a boarding pass, an old file." },
    { kind: "do", text: "Give the view room below, the fold starts from its own bottom edge." },
    { kind: "dont", text: "Do not use it on a full screen, the crease needs a visible edge to make sense." },
    { kind: "do", text: "Keep the duration near 1200 ms, paper opening fast reads as a blink rather than a fold." },
    { kind: "do", text: "With reduced motion the view simply appears." },
  ],
}
