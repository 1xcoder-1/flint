import type { EffectExample } from "./types";

export const effectGlitch: EffectExample = {
  group: "Exits",
  slug: "glitch",
  name: "Glitch",
  tagline: "The view breaks like a bad frame: columns tear out, re-jump on hard cuts, then drop."
  ,
  options: [
    { name: "`preset`", type: "`SwashPreset`", def: "`'dust'`", desc: "Set it to `'glitch'`." },
    { name: "`grain`", type: "`number`", def: "`6`", desc: "Grain size in px, which is also the column width. 5 to 8 px keeps the tear visible." },
    { name: "`duration`", type: "`number`", def: "`1500`", desc: "Full effect length in ms; omit it for 1500. Glitches are short: 700 to 1100, with 900 the sweet spot." },
    { name: "`n`", type: "`[number]`", def: "`[1]`", desc: "Tear distance, 0.4 to 2.5. Above 2 the columns file the frame apart too far to read." },
    { name: "`origin`", type: "`'left' | 'right' | 'top' | 'bottom' | 'center' | { x, y }`", def: "`none`", desc: "Which edge the corruption starts from. Without it it spreads left to right." },
    { name: "`direction`", type: "`'out' | 'in'`", def: "`'out'`", desc: "`'in'` snaps the columns back into place, like a frame resolving." },
    { name: "`field`", type: "`'cascade'`", def: "`none`", desc: "Replaces the native delay with a diagonal wave, for lists and full screens." },
  ],
  practices: [
    { kind: "do", text: "Use it for error states and fake-outs: a dead link, a dropped connection, a hacking cutscene." },
    { kind: "do", text: "Keep it short. Past a second, a glitch stops reading as corruption and starts reading as a bug." },
    { kind: "dont", text: "Do not use it on real destructive actions, users will trust the signal only as long as it means nothing." },
    { kind: "do", text: "The columns are deterministic per burst, so a scrubbed glitch replays the same tearing." },
    { kind: "do", text: "Reduced motion is handled by the library itself: the effect is skipped and the promise resolves at once, so keep your state update after the `await`." },
  ],
}
