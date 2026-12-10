/** Easing curves shared by the variants (core.ts). */

export const ss = (t: number) => t * t * (3 - 2 * t);
export const eo = (t: number) => { const u = 1 - t; return 1 - u * u * u; };
export const backOut = (t: number) => { const u = t - 1; return 1 + 2.7 * u * u * u + 1.7 * u * u; };
