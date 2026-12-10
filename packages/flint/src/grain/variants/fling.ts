import { DEFAULT_END } from '../core/constants';
import { flingAxis } from '../core/math';
import type { GrainVariant } from '../core/types';

export const fling: GrainVariant = {
  grain: 3, extra: 5, spread: 0.5, jitter: 0.08,
  duration: (P) => { const sp = Math.hypot(P.vx, P.vy) || 1000; return Math.min(1500, Math.max(700, 1800 - sp * 0.4)); },
  timing: (g, P) => {
    const { ux, uy, k } = flingAxis(P);
    const pn = ((g.lx - P.w / 2) * ux + (g.ly - P.h / 2) * uy) / (P.maxR || 1);
    return { delay: (1 - (pn + 1) / 2) * 0.45 + g.r1 * 0.1, life: Math.min(0.42 / Math.sqrt(k), 0.6) };
  },
  prepare(d, stride, count, P) {
    const { ux, uy, nx, ny, sp, k } = flingAxis(P);
    const msp = Math.min(sp, 5000);
    for (let i = 0; i < count; i++) {
      const o = i * stride;
      const travel = (80 + d[o + 3] * 160) * k, side = (d[o + 4] - 0.5) * 40 * k;
      d[o + 8] = ux * travel + nx * side;
      d[o + 9] = uy * travel + ny * side;
      const mom = (msp * ((d[o + 7] * P.sec) / DEFAULT_END)) / 3;
      d[o + 10] = ux * mom;
      d[o + 11] = uy * mom;
      d[o + 12] = (d[o + 5] - 0.5) * 5 * k;
    }
  },
  step(o, t, d, k) {
    const e = t * t, u = 1 - t, m = 1 - u * u * u;
    o.cx += d[k + 8] * e + d[k + 10] * m;
    o.cy += d[k + 9] * e + d[k + 11] * m;
    o.s = 1 - 0.5 * t;
    o.rot = d[k + 12] * e;
  },
};
