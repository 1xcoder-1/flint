import { eo, ss } from '../core/easing';
import type { GrainVariant } from '../core/types';

export const iris: GrainVariant = {
  // A camera aperture: a bright ring runs out from the touch point and closes over the view.
  grain: 3, natural: 'both', ownsOrigin: true, extra: 2, spread: 0.5, jitter: 0.08, tint: 'dominant',
  timing: (g, P) => {
    const dn = Math.min(1, Math.hypot(g.lx - P.ox, g.ly - P.oy) / (P.maxD || 1));
    return { delay: dn * 0.55 + g.r1 * 0.08, life: 0.4 };
  },
  prepare(d, stride, count, P) {
    for (let i = 0; i < count; i++) {
      const k = i * stride;
      const dx = d[k] - P.ox, dy = d[k + 1] - P.oy, dist = Math.hypot(dx, dy) || 1;
      d[k + 8] = dx / dist;
      d[k + 9] = dy / dist;
    }
  },
  step(o, t, d, k, P) {
    if (t >= 1 && P.dir === 1) { o.a = 1; return; }
    const rim = Math.sin(Math.min(1, t) * Math.PI);
    if (P.dir === 0) {
      const e = t * t;
      o.cx += d[k + 8] * 26 * e;
      o.cy += d[k + 9] * 26 * e;
      o.s = 1 - 0.6 * ss(Math.max(0, (t - 0.45) / 0.55));
      o.k = rim;
      o.a = 1 - ss(Math.max(0, (t - 0.5) / 0.5));
      return;
    }
    // In: the ring opens outward and the grains settle behind it.
    const v = 1 - eo(t);
    o.cx += d[k + 8] * 10 * v;
    o.cy += d[k + 9] * 10 * v;
    o.s = 0.4 + 0.6 * eo(t);
    o.k = rim;
    o.a = ss(Math.min(1, t * 2.4));
  },
};
