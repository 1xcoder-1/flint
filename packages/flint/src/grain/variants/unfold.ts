import { backOut, ss } from '../core/easing';
import type { GrainVariant } from '../core/types';

export const unfold: GrainVariant = {
  // A letter unfolding: the view opens from the bottom fold line, the crease darkest first.
  grain: 4, natural: 'in', extra: 3, tint: 'paper',
  timing: (g, P) => ({ delay: (1 - g.ly / P.h) * 0.5 + g.r1 * 0.06, life: 0.5 }),
  prepare(d, stride, count, P) {
    for (let i = 0; i < count; i++) {
      const k = i * stride, y = d[k + 1] / P.h;
      d[k + 8] = (P.h - d[k + 1]) * 0.9; // distance back to the fold line
      d[k + 9] = (d[k + 3] - 0.5) * 10 * y;
      d[k + 10] = y;
    }
  },
  step(o, t, d, k, P) {
    if (t >= 1) { o.a = 1; return; }
    const v = 1 - backOut(t), y = d[k + 10], crease = Math.min(3, Math.max(0.2, P.n0 ?? 1));
    o.cy += d[k + 8] * v;
    o.cx += d[k + 9] * v;
    o.s = 0.88 + 0.12 * (1 - v);
    // The crease shade must die out before the grain lands, or every grain keeps a grey film.
    o.dark = v * 0.45 * y * crease * (1 - ss(t));
    o.k = 0.4 * v * (1 - y); // the fold line itself catches the light
    o.a = ss(Math.min(1, t * 3.2));
  },
};
