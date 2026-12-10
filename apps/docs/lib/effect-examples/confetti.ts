import type { EffectExample } from "./types";

export const effectConfetti: EffectExample = {
  group: "Casual",
  slug: "confetti",
  name: "Confetti",
  tagline: "Bursts into a shower of spinning bits that flutter down.",
  options: [
    { name: "`preset`", type: "`SwashPreset`", def: "`'dust'`", desc: "Set it to `'confetti'`." },
    { name: "`grain`", type: "`number`", def: "`5`", desc: "Grain size in px. Bits want 4 to 7 px, small grain turns the shower into dust." },
    { name: "`duration`", type: "`number`", def: "`1500`", desc: "Full effect length in ms; omit it for 1500. Celebration, but still quick: 900 to 1400." },
    { name: "`origin`", type: "`'left' | 'right' | 'top' | 'bottom' | 'center' | { x, y }`", def: "`none`", desc: "Lights the shower in order from that side: `left` starts the launch on the left edge. It never moves the cannon, the bits always throw upward." },
    { name: "`direction`", type: "`'out' | 'in'`", def: "`'out'`", desc: "`'in'` collects the bits back into the view." },
    { name: "`n`", type: "`[number]`", def: "`[1]`", desc: "Spread of the launch fan, 0.4 to 2. Above 1 the shower opens sideways." },
  ],
  practices: [
    { kind: "do", text: "Use it for rare, earned moments: shipping a build, finishing a run, sending an invite, a first sale." },
    { kind: "do", text: "Colored views confetti best: each bit keeps a share of the view's own hue." },
    { kind: "dont", text: "Do not confetti routine actions, a save or a toggle does not deserve a shower." },
    { kind: "do", text: "Keep grain at 5 px or above and the duration under 1400 ms, it is a burst, not weather." },
    { kind: "do", text: "Reduced motion is handled by the library itself: the effect is skipped and the promise resolves at once, so keep your state update after the `await`." },
  ],
}
