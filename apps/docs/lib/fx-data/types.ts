export type FxSettings = {
  mode: string | null;
  /** Entrance demos can be driven by the hook or by the `FlintIn` component itself. */
  driver: "hook" | "component";
  origin: string;
  direction: "out" | "in";
  field: boolean;
  grain: number;
  fling: number;
  knob: number | null;
  haptics: boolean;
  duration: number;
};

export type KnobSpec = {
  key: string; title: string; min: number; max: number; step: number; def: number;
  fmt: (v: number) => string; when?: (s: FxSettings) => boolean;
};
