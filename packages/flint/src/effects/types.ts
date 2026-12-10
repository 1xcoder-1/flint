import type { RefObject } from "react";

/** The 42 effects, in the same groups the docs use. */
export type SwashPreset =
  | "dust" | "sand" | "ember" | "pixel" | "vortex" | "shatter" | "stream"
  | "puff" | "shred" | "crush" | "zap" | "ripple"
  | "crumble" | "sweep" | "evaporate"
  | "ash" | "glitch" | "frost" | "scatter"
  | "gather" | "rain" | "print" | "sparkle" | "sink"
  | "unfold" | "bloom" | "dew" | "weave" | "tide"
  | "snap" | "fling" | "charge"
  | "morph" | "iris" | "blinds" | "tunnel" | "phosphor"
  | "peel" | "melt" | "confetti" | "fizz" | "popcorn";

export type SwashOrigin = "left" | "right" | "top" | "bottom" | "center" | { x: number; y: number };
export type SwashPoint = { x: number; y: number };
export type SwashBox = { x: number; y: number; width: number; height: number };

export interface FlintOptions {
  /** Which of the 42 effects to run. `morph` needs two snapshots: use `useFlintMorph` for it. */
  preset?: SwashPreset;
  /** Grain size in px. Each preset has its own default; raised automatically past 5000 grains. */
  grain?: number;
  /** Burst duration in ms. */
  duration?: number;
  /** `out` takes the view apart, `in` assembles it. Presets pick their natural direction. */
  direction?: "in" | "out";
  /** Where the effect starts from. A point is in element-local px, not a 0-1 fraction. */
  origin?: SwashOrigin;
  /** Swipe velocity for `fling`. */
  velocity?: SwashPoint;
  /** Where `stream` flies to, in viewport px. */
  target?: SwashBox;
  /** Element `stream` flies to; its bounds become `target`. */
  to?: RefObject<HTMLElement | null>;
  /**
   * Called when the view is whole: the frame the last grain lands. For an entrance that is before
   * the burst ends, which is what lets the real element come back underneath the grains. For
   * `stream`, it is when the grains land in `to`.
   */
  onArrive?: () => void;
  /** Variant knobs (snap count, shatter shards, peel anchor, …). */
  n?: number[];
  /** Replaces the native delay with a diagonal wave, for lists and screens. */
  field?: "cascade";
  /** Row boundaries in local Y used by `field: 'cascade'`. */
  rows?: number[];
  /** Keep progress at 0 until a gesture releases it (charge, peel). */
  hold?: boolean;
  /** The element is `position: fixed`; grains ignore page scroll. */
  fixed?: boolean;
  /** Called when the burst is over and the overlay canvas is clear. */
  onDone?: () => void;
}

export interface UseFlintResult<T extends HTMLElement = HTMLDivElement> {
  ref: RefObject<T | null>;
  /** Play the effect on the element attached to `ref`. */
  flint: (options?: FlintOptions) => Promise<void>;
  /** True while the grains are flying. */
  flinting: boolean;
  /** @deprecated Use `flint`. */
  dissolve: (options?: FlintOptions) => Promise<void>;
  /** @deprecated Use `flinting`. */
  dissolving: boolean;
}

/** @deprecated Renamed to `FlintOptions`. */
export type DissolveOptions = FlintOptions;
/** @deprecated Renamed to `UseFlintResult`. */
export type UseDissolveResult<T extends HTMLElement = HTMLDivElement> = UseFlintResult<T>;
