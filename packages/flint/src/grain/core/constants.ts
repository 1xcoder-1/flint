/** Shared engine constants. */
export const DPR = typeof window === 'undefined' ? 1 : Math.min(2, window.devicePixelRatio || 1);
export const MAX_GRAINS = 5000;
export const DEFAULT_END = 1.2;
/** Per grain: lx, ly, r1, r2, r3, r4, delay, life, then the variant's extra slots. */
export const BASE = 8;
