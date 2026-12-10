import { backOut, ss } from '../core/easing';
import type { GrainVariant } from '../core/types';

export const weave: GrainVariant = {
  // Warp and weft: odd rows slide in from the right, even rows from the left, and pull tight.
  grain: 3, natural: 'in', spread: 0.35, jitter: 0.05, extra: 1,
  timing: (g, P) => ({ delay: (g.row / Math.max(1, P.rows - 1)) * 0.55 + (g.col / Math.max(1, P.cols - 1)) * 0.06, life: 0.45 }),
  prepare(d, stride, count, P) {
    for (let i = 0; i < count; i++) {
      const k = i * stride;
      const side = Math.floor(d[k + 1] / P.grain) % 2 ? 1 : -1;
      d[k + 8] = side * (P.w * 0.5 + 40);
    }
  },
  step(o, t, d, k) {
    if (t >= 1) { o.a = 1; return; }
    const v = 1 - backOut(t); // threads cross the mark a hair, then the cloth settles
    o.cx += d[k + 8] * v;
    o.a = ss(Math.min(1, t * 2.6));
    o.s = 1 + 0.1 * v;
  },
};
