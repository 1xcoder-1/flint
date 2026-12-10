/**
 * Public entry for the grain engine. The implementation lives split across:
 * - core/      shared infrastructure (constants, types, easing, stage, math, params, tint)
 * - variants/  one file per effect preset + the VARIANTS registry
 * - runner.ts  the burst loop (single module-level loop state)
 * - play.ts    play() entry point + cascade field
 * - morph.ts   the morph effect
 * This file only re-exports the engine's public surface.
 */
export { play } from './play';
export { morph } from './morph';
export { VARIANTS } from './variants';
export type { BurstHandle } from './core/types';
