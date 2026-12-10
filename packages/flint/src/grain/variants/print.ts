import { eo, ss } from '../core/easing';
import type { GrainVariant } from '../core/types';

export const print: GrainVariant = {
  grain: 3, natural: 'in', tint: [0.08, 0.08, 0.09], // fresh ink is black
  timing: (g, P) => ({ delay: (g.row / Math.max(1, P.rows - 1)) * 0.8 + g.r1 * 0.03, life: 0.3 }),
  step(o, t) {
    if (t >= 1) { o.a = 1; return; }
    const v = 1 - eo(t);
    o.cy -= 8 * v;
    o.s = 1 + 0.45 * v;
    o.k = 1 - ss(t); // fresh black ink, fades to the real colors
    o.a = ss(Math.min(1, t * 2.5));
  },
};
