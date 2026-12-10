import { eo, ss } from '../core/easing';
import type { GrainVariant } from '../core/types';

export const ripple: GrainVariant = {
  // A stone in water: one crest runs outward from the touch point and carries the view with it.
  // Natural both ways, so the same rings also bring a view in, running inward until they settle.
  grain: 3, natural: 'both', ownsOrigin: true, extra: 4, spread: 0.5, jitter: 0.1,
  timing: (g, P) => {
    const dn = Math.min(1, Math.hypot(g.lx - P.ox, g.ly - P.oy) / (P.maxD || 1));
    return { delay: dn * 0.5 + g.r1 * 0.1, life: 0.45 };
  },
  prepare(d, stride, count, P) {
    const reach = P.n0 > 0 ? P.n0 : 1;
    for (let i = 0; i < count; i++) {
      const k = i * stride;
      const dx = d[k] - P.ox, dy = d[k + 1] - P.oy, dist = Math.hypot(dx, dy) || 1;
      d[k + 8] = dx / dist; d[k + 9] = dy / dist; // radial unit, outward
      d[k + 10] = Math.max(0.3, 1 - dist / (P.maxD || 1)) * reach; // crest height, tallest by the stone
      d[k + 11] = (d[k + 4] - 0.5) * 2.4; // tangential spray
    }
  },
  step(o, t, d, k, P) {
    if (t >= 1 && P.dir === 1) { o.a = 1; return; }
    const amp = d[k + 10], tx = -d[k + 9], ty = d[k + 8];
    if (P.dir === 0) {
      // Out: the crest lifts the grain, then drops it as the ring flattens.
      const e = t * t, wave = Math.sin(t * 9.4) * (1 - t) * amp;
      o.cx += d[k + 8] * (24 + 78 * amp) * e + tx * d[k + 11] * 22 * e;
      o.cy += d[k + 9] * (24 + 78 * amp) * e + ty * d[k + 11] * 22 * e;
      o.s = 1 - 0.42 * t + 0.18 * wave;
      o.rot = d[k + 11] * 3 * e;
      o.a = 1 - ss(t);
      return;
    }
    // In: rings travel inward, the last wobble dying out as the grain lands.
    const v = 1 - eo(t), wave = Math.sin(t * 9.4 + d[k + 11] * 2) * (1 - t) * amp;
    o.cx += d[k + 8] * (28 + 86 * amp) * v + tx * wave * 7;
    o.cy += d[k + 9] * (28 + 86 * amp) * v + ty * wave * 7;
    o.s = 0.72 + 0.28 * eo(t) - 0.06 * wave;
    o.rot = d[k + 11] * 2 * v;
    o.a = ss(Math.min(1, t * 2.2));
  },
};
