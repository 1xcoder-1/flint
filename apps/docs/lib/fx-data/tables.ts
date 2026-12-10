import type { KnobSpec } from "./types";

/* ---------- variant fact tables (mirrors web/playground.js) ---------- */

export const GRAIN: Record<string, number> = {
  dust: 3, sand: 2.5, ember: 3, pixel: 7, vortex: 3, shatter: 3, stream: 3.5,
  gather: 3, rain: 3, print: 3, snap: 3, fling: 3, charge: 3, morph: 4, peel: 3, melt: 3,
  puff: 3.5, shred: 4, crush: 3, sparkle: 2.5, sink: 3, zap: 3, ripple: 3,
  crumble: 5, sweep: 4, evaporate: 2.5, unfold: 4, bloom: 3,
  iris: 3, blinds: 4, confetti: 5, fizz: 3,
  ash: 3.5, glitch: 6, frost: 3.5, scatter: 4,
  dew: 3, weave: 3, tide: 3,
  tunnel: 3, phosphor: 3,
  popcorn: 5,
};
export const ATLAS = ["dust", "sand", "ember", "pixel", "vortex", "snap", "fling",
  "stream", "gather", "rain", "print", "charge", "peel",
  "puff", "shred", "crush", "sparkle", "sink", "zap", "ripple",
  "crumble", "sweep", "evaporate", "iris", "blinds", "confetti", "fizz",
  "ash", "glitch", "scatter", "dew", "weave", "tide", "tunnel", "phosphor", "popcorn"];
export const ENTRANCES = ["gather", "rain", "print", "sparkle", "sink", "unfold", "bloom", "dew", "weave", "tide"];
export const CLASSIC = ["dust", "sand", "ember", "pixel", "vortex"];
export const ORIGINS = ["auto", "touch", "left", "right", "top", "bottom", "center"];
export const FLINGS = [
  { label: "slow right", v: { x: 600, y: 0 } },
  { label: "fast right", v: { x: 2600, y: -200 } },
  { label: "up left", v: { x: -900, y: -1400 } },
];

export const KNOB: Record<string, KnobSpec> = {
  snap: { key: "n", title: "Push", min: 0.4, max: 2, step: 0.1, def: 1, fmt: (v) => `${v}x` },
  shatter: { key: "n", title: "Shards", min: 60, max: 400, step: 10, def: 220, fmt: (v) => `${v}` },
  charge: { key: "holdMs", title: "Hold time", min: 400, max: 3000, step: 100, def: 1200, fmt: (v) => `${v} ms` },
  ripple: { key: "n", title: "Crest", min: 0.4, max: 2.5, step: 0.1, def: 1, fmt: (v) => `${v}x` },
  zap: { key: "n", title: "Flicker", min: 0.4, max: 2, step: 0.1, def: 1, fmt: (v) => `${v}x` },
  confetti: { key: "n", title: "Spread", min: 0.4, max: 2, step: 0.1, def: 1, fmt: (v) => `${v}x` },
  blinds: { key: "n", title: "Stagger", min: 0.3, max: 1.5, step: 0.05, def: 1, fmt: (v) => `${v}x` },
  evaporate: { key: "n", title: "Drift", min: 0.3, max: 2, step: 0.1, def: 1, fmt: (v) => `${v}x` },
  unfold: { key: "n", title: "Crease", min: 0.2, max: 3, step: 0.1, def: 1, fmt: (v) => `${v}x` },
  glitch: { key: "n", title: "Jump", min: 0.4, max: 2.5, step: 0.1, def: 1, fmt: (v) => `${v}x` },
  scatter: { key: "n", title: "Throw", min: 0.5, max: 2.5, step: 0.1, def: 1, fmt: (v) => `${v}x` },
  tunnel: { key: "n", title: "Depth", min: 0.5, max: 2.5, step: 0.1, def: 1, fmt: (v) => `${v}x` },
  phosphor: { key: "n", title: "Glow", min: 0.4, max: 2, step: 0.1, def: 1, fmt: (v) => `${v}x` },
  popcorn: { key: "n", title: "Pop", min: 0.5, max: 2, step: 0.1, def: 1, fmt: (v) => `${v}x` },
};

export const MODES: Record<string, { title: string; opts: [string, string][]; def: string }> = {
  ...Object.fromEntries(CLASSIC.map((id) => [id, {
    title: "Trigger", opts: [["tap", "tap"], ["scrub", "scrub"]], def: "tap",
  }])),
};

export const naturalOf = (id: string) => (ENTRANCES.includes(id) ? "in" : "out");

/** Package name used in every generated snippet. */
export const PKG = "@flintt/react-flint";
