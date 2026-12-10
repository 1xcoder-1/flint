/* Grain engine hooks: run any of the 42 grain effects on any element. */
export { useFlint } from "./effects/use-grain";
export {
  FlintIn, useFlintHold, useFlintMorph, useFlintPeel,
} from "./effects/wrappers";
export type { FlintInProps, UseFlintHoldOptions, UseFlintPeelOptions } from "./effects/wrappers";
export type {
  FlintOptions,
  SwashBox,
  SwashOrigin,
  SwashPoint,
  SwashPreset,
  UseFlintResult,
} from "./effects/types";

/* Old dissolve names, kept so existing imports keep working. Same functions, only the names
   changed: prefer the Flint names, and see the "Old dissolve names" table in the README. */
/** @deprecated Renamed to `useFlint`. Same hook, same return value. */
export { useFlint as useDissolve } from "./effects/use-grain";
/** @deprecated Renamed to `FlintIn`, `useFlintHold`, `useFlintMorph` and `useFlintPeel`. */
export {
  FlintIn as DissolveIn, useFlintHold as useDissolveHold,
  useFlintMorph as useDissolveMorph, useFlintPeel as useDissolvePeel,
} from "./effects/wrappers";
/** @deprecated Renamed to `FlintInProps`. */
export type { FlintInProps as DissolveInProps } from "./effects/wrappers";
/** @deprecated Renamed to `FlintOptions` and `UseFlintResult`. */
export type { DissolveOptions, UseDissolveResult } from "./effects/types";
