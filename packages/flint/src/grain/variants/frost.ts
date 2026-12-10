import { eo, ss } from '../core/easing';
import type { GrainVariant } from '../core/types';

export const frost: GrainVariant = {
  // Ice creeping from the edges: the grain does not move while it freezes (a cold film grows
  // over the still view), then the frosted surface lets go as fine powder.
  grain: 3.5, spread: 0.45, jitter: 0.08, tint: [0.78, 0.9, 1], extra: 1,
  timing: (g, P) => {
    const half = Math.min(P.w, P.h) / 2 || 1;
    const edge = Math.min(g.lx, P.w - g.lx, g.ly, P.h - g.ly) / half;
    return { delay: Math.min(1, edge) * 0.4 + g.r1 * 0.05, life: 0.6 };
  },
  prepare(d, stride, count) {
    for (let i = 0; i < count; i++) d[i * stride + 8] = (d[i * stride + 3] - 0.5) * 14;
  },
  step(o, t, d, k) {
    if (t < 0.6) {
      // Freeze: perfectly still, only the ice film and a small crystal swell.
      o.s = 1 + 0.18 * eo(t / 0.6);
      o.k = 0.95 * eo(t / 0.6);
      o.a = 1;
      return;
    }
    // Shatter: the frosted surface breaks as powder, a short sharp fall.
    const q = (t - 0.6) / 0.4;
    o.cx += d[k + 8] * q;
    o.cy += 150 * q * q;
    o.s = 1.18 - 0.5 * q;
    o.k = 1 - q * 0.4;
    o.a = 1 - ss(q);
  },
};
