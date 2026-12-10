import type { EffectExample } from "./types";

export const effectTunnel: EffectExample = {
  group: "Special",
  slug: "tunnel",
  name: "Tunnel",
  tagline: "The view drops through its own centre to a far point, then rushes back past you."
  ,
  options: [
    { name: "`preset`", type: "`SwashPreset`", def: "`'dust'`", desc: "Set it to `'tunnel'`." },
    { name: "`grain`", type: "`number`", def: "`3`", desc: "Grain size in px. Raised automatically past about 5000 grains per burst." },
    { name: "`duration`", type: "`number`", def: "`1500`", desc: "Full effect length in ms; omit it for 1500. Both legs share it: 1200 to 1700." },
    { name: "`origin`", type: "`'left' | 'right' | 'top' | 'bottom' | 'center' | { x, y }`", def: "`'center'`", desc: "The vanishing point. Every grain moves along the line from it, so placement is composition." },
    { name: "`n`", type: "`[number]`", def: "`[1]`", desc: "Depth of the return pass, 0.5 to 2.5. Higher values fly the grains well past the frame." },
    { name: "`direction`", type: "`'out' | 'in'`", def: "`'out'`", desc: "`'in'` runs it backwards: the view approaches from the far point and resolves." },
    { name: "`field`", type: "`'cascade'`", def: "`none`", desc: "Replaces the radial delay with a diagonal wave: the depth still runs to `origin`, but the whole view drops at once instead of ring by ring." },
  ],
  practices: [
    { kind: "do", text: "Use it for travel between levels of the same thing: a card into its detail, a map into a street." },
    { kind: "do", text: "Align `origin` with where the next screen's content will sit, so the far point hands off to it." },
    { kind: "dont", text: "Avoid it on wide thin views, the depth axis has nothing to recede along." },
    { kind: "do", text: "Keep the exit and the destination under one second apart; the effect is a doorway, not a cutscene." },
    { kind: "do", text: "Reduced motion is handled by the library itself: the effect is skipped and the promise resolves at once, so keep your state update after the `await`." },
  ],
}
