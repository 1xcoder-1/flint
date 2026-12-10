import type { EffectExample } from "./types";

export const effectStream: EffectExample = {
  group: "Exits",
  slug: "stream",
  name: "Stream",
  tagline: "The view flies into a target, like a file dropped in the trash.",
  options: [
    { name: "`preset`", type: "`SwashPreset`", def: "`'dust'`", desc: "Set it to `'stream'`." },
    { name: "`to`", type: "`RefObject<HTMLElement | null> | SwashBox`", def: "`window bottom`", desc: "Target the grains fly into: a ref (measured on the fly) or a viewport rect. Without it, the bottom center of the window." },
    { name: "`onArrive`", type: "`() => void`", def: "`none`", desc: "Called when the burst ends, which is the moment the grains settle on the target. Bump a badge or a counter here." },
    { name: "`grain`", type: "`number`", def: "`3.5`", desc: "Grain size in px. Raised automatically past about 5000 grains per burst." },
    { name: "`duration`", type: "`number`", def: "`1500`", desc: "Full effect length in ms." },
    { name: "`origin`", type: "`'left' | 'right' | 'top' | 'bottom' | 'center' | { x, y }`", def: "`none`", desc: "Overrides the default order (closest grains to the target leave first)." },
    { name: "`direction`", type: "`'out' | 'in'`", def: "`'out'`", desc: "`'in'` builds the view out of the target's grains, so pass `to` (or `target`) to say where they come from." },
    { name: "`field`", type: "`'cascade'`", def: "`none`", desc: "Replaces the native delay with a diagonal wave, for lists and full screens." },
  ],
  practices: [
    { kind: "do", text: "Use it to show where something went: a file into a folder, an item into the cart, a mail into the archive." },
    { kind: "do", text: "Pass a ref as `to` and bump a badge in `onArrive`, the arrival is the payoff." },
    { kind: "dont", text: "Avoid targets hidden under other views, grains fly in a straight overlay above everything." },
    { kind: "do", text: "Pair `direction: 'in'` with the same `to` to bring an item back from where it went." },
    { kind: "do", text: "Reduced motion is handled by the library itself: the effect is skipped and the promise resolves at once, so keep your state update after the `await`." },
  ],
}
