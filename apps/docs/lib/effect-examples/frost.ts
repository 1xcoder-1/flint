import type { EffectExample } from "./types";

export const effectFrost: EffectExample = {
  group: "Exits",
  slug: "frost",
  name: "Frost",
  tagline: "Freezes inward from the edges, perfectly still, then the frosted surface shatters as powder."
  ,
  options: [
    { name: "`preset`", type: "`SwashPreset`", def: "`'dust'`", desc: "Set it to `'frost'`." },
    { name: "`grain`", type: "`number`", def: "`3.5`", desc: "Grain size in px. 3 to 4 px gives the crystals room to swell." },
    { name: "`duration`", type: "`number`", def: "`1500`", desc: "Full effect length in ms; omit it for 1500. Frosting is patient: 1900 reads better than a fast freeze." },
    { name: "`direction`", type: "`'out' | 'in'`", def: "`'out'`", desc: "`'in'` thaws: the view crystallises into place from its edges inward." },
  ],
  practices: [
    { kind: "do", text: "Use it for locking and parking: a frozen account, a snoozed alarm, a level that waits for tomorrow." },
    { kind: "do", text: "Frost keeps its own order by default, edges first and center last; `origin` trades that for a wave from one side." },
    { kind: "dont", text: "Avoid it on time-critical UI, two seconds of ice is a deliberate brake on the flow." },
    { kind: "do", text: "It sits well on photos: the cold tint reads as a glaze over the image, not over the interface." },
    { kind: "do", text: "Reduced motion is handled by the library itself: the effect is skipped and the promise resolves at once, so keep your state update after the `await`." },
  ],
}
