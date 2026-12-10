import type { EffectExample } from "./types";

export const effectTide: EffectExample = {
  group: "Entrances",
  slug: "tide",
  name: "Tide",
  tagline: "A crest travels across the view as it arrives: it lands bent, then lays flat."
  ,
  options: [
    { name: "`preset`", type: "`SwashPreset`", def: "`'dust'`", desc: "Set it to `'tide'`. Any exit preset also works as an entrance." },
    { name: "`grain`", type: "`number`", def: "`3`", desc: "Grain size in px. Raised automatically past about 5000 grains per burst." },
    { name: "`duration`", type: "`number`", def: "`1500`", desc: "Full effect length in ms; omit it for 1500. A tide is the longest wave: 1200 to 1600 reads better than 1000." },
    { name: "`origin`", type: "`'left' | 'right' | 'top' | 'bottom' | 'center' | { x, y }`", def: "`none`", desc: "Which shore the swell comes from. Without it it rolls in from the left." },
    { name: "`direction`", type: "`'out' | 'in'`", def: "`'in'`", desc: "`FlintIn` always plays `in`. With `useFlint`, `'out'` takes the view apart with this preset instead." },
    { name: "`play`", type: "`boolean`", def: "`true`", desc: "`FlintIn` only. Plays on mount; flip it from false to true to play later." },
    { name: "`onArrive`", type: "`() => void`", def: "`none`", desc: "`FlintIn` only. Called once the real view is visible." },
    { name: "`field`", type: "`'cascade'`", def: "`none`", desc: "Replaces the native delay with a diagonal wave, for lists and full screens." },
  ],
  practices: [
    { kind: "do", text: "Use it when content replaces the previous screen as a whole: tabs, dashboards, story pages." },
    { kind: "do", text: "`origin: 'left'` matches reading order; the swell then lands left-column first." },
    { kind: "dont", text: "Avoid it for queued inserts (chats, feeds); rain and sink already own that lane." },
    { kind: "do", text: "The slight lift on the crest is the water memory; point views that need flat-and-boring entry to `gather` instead." },
    { kind: "do", text: "With reduced motion the view simply appears." },
  ],
}
