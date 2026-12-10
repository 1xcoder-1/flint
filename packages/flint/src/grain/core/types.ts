/** Shared engine types, moved verbatim from the original engine.ts. */

export type Point = { x: number; y: number };
export type Origin = 'left' | 'right' | 'top' | 'bottom' | 'center' | Point;
export type Box = { x: number; y: number; width: number; height: number };
export type Tint = 'dominant' | 'paper' | [number, number, number];

/** A snapshot on screen: a DPR canvas of w x h css px, drawn at (x, y) in viewport px. */
export type Snapshot = { source: HTMLCanvasElement; x: number; y: number; w: number; h: number };

export type PlayOptions = Snapshot & {
  preset?: string;
  grain?: number;
  duration?: number;
  direction?: 'in' | 'out';
  origin?: Origin;
  velocity?: Point;
  /** Where stream flies to, in viewport px. */
  target?: Box;
  /** Variant knobs, as the native n uniforms. */
  n?: number[];
  /** Keep progress at 0 (aux driven pre phase, used by charge) until release(). */
  hold?: boolean;
  /** The element is position: fixed, grains ignore page scroll. */
  fixed?: boolean;
  field?: 'cascade';
  /** Row bounds for the cascade field, in local px. */
  rows?: number[];
};

export type Aux = { a0: number; a1: number };

export type BurstHandle = {
  /** The view is whole again. For an entrance that is the frame the last grain lands, which is
   *  before the burst ends: reveal the real node there and the mosaic hands over without a blink. */
  settled: Promise<void>;
  done: Promise<void>;
  aux: Aux;
  /** Drives the raw progress by hand (scrub). */
  set: (p: number) => void;
  /** Plays on from the held or scrubbed progress. */
  release: () => void;
  cancel: () => void;
};

export type Params = {
  x: number; y: number; w: number; h: number; grain: number;
  cols: number; rows: number; maxR: number; dir: number; sec: number;
  ox: number; oy: number; maxD: number;
  vx: number; vy: number; tx: number; ty: number; tw: number; th: number;
  n0: number; n1: number; n2: number;
};

export type Grain = { i: number; col: number; row: number; lx: number; ly: number; r1: number; r2: number; r3: number; r4: number };

/** What a variant's step() writes for one grain. */
export type Out = { cx: number; cy: number; s: number; rot: number; a: number; k: number; shade: number; dark: number; paper: number };

export type GrainVariant = {
  custom?: false;
  grain: number;
  spread?: number;
  jitter?: number;
  tint?: Tint;
  end?: number;
  ownsOrigin?: boolean;
  extra?: number;
  natural?: 'in' | 'out' | 'both';
  /** Liquid look: blur radius before the alpha threshold. */
  goo?: number;
  duration?: (P: Params) => number;
  timing: (g: Grain, P: Params) => { delay: number; life: number };
  prepare?: (d: Float32Array, stride: number, count: number, P: Params) => void;
  step: (o: Out, t: number, d: Float32Array, k: number, P: Params, a0: number, a1: number) => void;
  post?: (b: GrainBurst, p: number, offX: number, offY: number) => void;
};

export type CustomVariant = {
  custom: true;
  grain: number;
  end?: number;
  start?: (opts: PlayOptions, finish: () => void, aux: Aux) => DrawBurst;
};

export type Variant = GrainVariant | CustomVariant;

export type BurstBase = {
  end: number;
  rev: boolean;
  duration: number;
  start: number | null;
  sx0: number | null;
  sy0: number | null;
  aux: Aux;
  manual: number | null;
  finish: () => void;
  /** Progress (the variant's own p) at which every grain has landed; unset for a burst that flies away. */
  settle?: number;
  /** Progress at which the last grain reaches its own t = 1, so a burst that flies away has nothing left to draw. */
  rest?: number;
  /** Fired once at `settle`, then cleared. Only a burst that settles uses it. */
  onRest?: (() => void) | null;
};

export type GrainBurst = BurstBase & {
  v: GrainVariant;
  P: Params;
  d: Float32Array;
  stride: number;
  count: number;
  source: HTMLCanvasElement;
  tinted: HTMLCanvasElement | null;
};

export type DrawBurst = BurstBase & { draw: (p: number, offX: number, offY: number) => void };

export type Burst = GrainBurst | DrawBurst;
