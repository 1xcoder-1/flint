import { burstOut } from '../core/math';
import type { GrainVariant } from '../core/types';

export const charge: GrainVariant = {
  grain: 3, end: 1, ownsOrigin: true, extra: 5, tint: 'dominant', // heats toward the element's own color
  timing: (g, P) => ({ delay: (Math.hypot(g.lx - P.ox, g.ly - P.oy) / (P.maxD || 1)) * 0.4 + g.r1 * 0.06, life: 0.5 }),
  prepare(d, stride, count, P) {
    const f = burstOut(d, P, (P.n0 > 0 ? P.n0 : 1) * 1.4, 8, false);
    for (let i = 0; i < count; i++) {
      const k = i * stride, lx = d[k], ly = d[k + 1];
      f(k);
      let edge = lx, nx = -1, ny = 0;
      if (P.w - lx < edge) { edge = P.w - lx; nx = 1; ny = 0; }
      if (ly < edge) { edge = ly; nx = 0; ny = -1; }
      if (P.h - ly < edge) { edge = P.h - ly; nx = 0; ny = 1; }
      d[k + 10] = nx; d[k + 11] = ny; d[k + 12] = Math.max(0, edge);
    }
  },
  step(o, t, d, k, _P, a0, a1) {
    const c = a0 < 0 ? 0 : a0 > 1 ? 1 : a0;
    if (c > 0) {
      const c2 = c * c, keep = 1 - t, r2 = d[k + 3], r4 = d[k + 5];
      const A = c2 * 2.5 * keep;
      o.cx += Math.sin(a1 * 0.05 + r4 * 6.28) * A;
      o.cy += Math.cos(a1 * 0.047 + r2 * 6.28) * A;
      const band = c * 12, edge = d[k + 12];
      if (edge < band) {
        const f = 1 - edge / band;
        const push = f * c * 6 * d[k + 4] * keep * (0.6 + 0.4 * Math.sin(a1 * 0.013 + r2 * 6.28));
        o.cx += d[k + 10] * push;
        o.cy += d[k + 11] * push;
        o.a *= 1 - 0.3 * f * c;
      }
      o.k = c2 * 0.85; // heat toward the element's dominant color
    }
    if (t > 0) {
      const u = 1 - t, e = 1 - u * u * u;
      o.cx += d[k + 8] * e;
      o.cy += d[k + 9] * e - 20 * t * t;
      o.s = 1 - 0.6 * t;
      o.rot = (d[k + 5] - 0.5) * 4 * e;
    }
  },
};
