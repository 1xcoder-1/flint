import type { EffectExample } from "./types";

export const effectPrint: EffectExample = {
  group: "Entrances",
  slug: "print",
  name: "Print",
  tagline: "The view is printed in, line by line.",
  options: [
    { name: "`preset`", type: "`SwashPreset`", def: "`'dust'`", desc: "Set it to `'print'`. Any exit preset also works as an entrance." },
    { name: "`grain`", type: "`number`", def: "`3`", desc: "Grain size in px. Raised automatically past about 5000 grains per burst." },
    { name: "`duration`", type: "`number`", def: "`1500`", desc: "Full effect length in ms; omit it for 1500. Entrances read better around 1200." },
    { name: "`origin`", type: "`'left' | 'right' | 'top' | 'bottom' | 'center' | { x, y }`", def: "`none`", desc: "Where the view starts to assemble. Without it the variant uses its own order." },
    { name: "`direction`", type: "`'out' | 'in'`", def: "`'in'`", desc: "`FlintIn` always plays `in`. With `useFlint`, `'out'` takes the view apart with this preset instead." },
    { name: "`play`", type: "`boolean`", def: "`true`", desc: "`FlintIn` only. Plays on mount; flip it from false to true to play later." },
    { name: "`onArrive`", type: "`() => void`", def: "`none`", desc: "`FlintIn` only. Called once the real view is visible." },
    { name: "`field`", type: "`'cascade'`", def: "`none`", desc: "Replaces the native delay with a diagonal wave, for lists and full screens." },
  ],
  practices: [
    { kind: "do", text: "Made for documents that are produced: receipts, tickets, invoices, generated reports." },
    { kind: "do", text: "Tall views read best, the head prints line by line from the top." },
    { kind: "dont", text: "Avoid it on short pills or chips, there are too few lines to see the print." },
    { kind: "do", text: "Fresh ink starts with a cool tint and settles to the real colors, so it works on light and dark themes." },
    { kind: "do", text: "With reduced motion the view simply appears." },
  ],
}
