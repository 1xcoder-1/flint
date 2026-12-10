import type { EffectExample } from "./types";

export const effectCharge: EffectExample = {
  group: "Gestures",
  slug: "charge",
  name: "Charge",
  tagline: "Hold to heat the view up, it bursts at full charge.",
  options: [
    { name: "`holdMs`", type: "`number`", def: "`1200`", desc: "Time to reach full charge. The view shakes, frays and heats on the way." },
    { name: "`grain`", type: "`number`", def: "`3`", desc: "Grain size in px. Raised automatically past about 5000 grains per burst." },
    { name: "`duration`", type: "`number`", def: "`900`", desc: "Full effect length in ms. Length of the final burst." },
    { name: "`onCommit`", type: "`() => void`", def: "`none`", desc: "Called the moment the release commits (held at least `holdMs`), as the fly-off starts." },
    { name: "`n`", type: "`[push]`", def: "`[1]`", desc: "With `flint({ preset: 'charge' })`: push multiplier of the burst." },
  ],
  practices: [
    { kind: "do", text: "Use it to confirm destructive actions without a dialog: delete an account, wipe a project." },
    { kind: "do", text: "Give the press its own progress ring or label so users know to keep holding." },
    { kind: "do", text: "Keep holdMs between 800 and 1600. Shorter triggers by accident, longer feels broken." },
    { kind: "dont", text: "Do not use it for frequent actions, a hold on every delete gets tedious." },
    { kind: "do", text: "With reduced motion the hold still works, only the burst is skipped." },
  ],
}
