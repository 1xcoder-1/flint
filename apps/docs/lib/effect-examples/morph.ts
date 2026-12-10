import type { EffectExample } from "./types";

export const effectMorph: EffectExample = {
  group: "Special",
  slug: "morph",
  name: "Morph",
  tagline: "View A breaks down and rebuilds itself as view B.",
  options: [
    { name: "`refA, refB`", type: "`RefObject<HTMLDivElement | null>`", def: "`none`", desc: "Attach one to each view. Both stay mounted and laid out, stacked on top of each other." },
    { name: "`styleA, styleB`", type: "`CSSProperties`", def: "`none`", desc: "From the hook: A sits in flow, B is absolute over it. Put them on the two ref wrappers." },
    { name: "`reverse`", type: "`boolean`", def: "`false`", desc: "Morph B back into A." },
    { name: "`grain`", type: "`number`", def: "`4`", desc: "Grain size in px. Same ceiling as the play() presets: a grid that would pass about 5000 grains on the larger of the two views is raised to fit, and snapped to the device pixel grid so the settled view is not resampled." },
    { name: "`duration`", type: "`number`", def: "`1100`", desc: "Full effect length in ms; omit it for 1100. The hook passes its own default through." },
  ],
  practices: [
    { kind: "do", text: "Use it for state changes of the same element: Follow to Following, Download to Open, Add to In cart." },
    { kind: "do", text: "Keep both views the same size and stacked, the grains pair by brightness." },
    { kind: "do", text: "Show the view you are leaving and fade the other one with `opacity`. `display: none` leaves morph nothing to capture, and a spare view left on top paints over the result." },
    { kind: "dont", text: "Avoid morphing two very different layouts, it reads as noise rather than a change." },
    { kind: "do", text: "Grain 3 to 4 px on buttons: morph draws two atlases, so keep the grids small." },
    { kind: "do", text: "Reduced motion is handled by the library itself: the effect is skipped and the promise resolves at once, so keep your state update after the `await`." },
  ],
}
