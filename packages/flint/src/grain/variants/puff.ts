import { eo, ss } from '../core/easing';
import { cloudScale } from '../core/math';
import type { GrainVariant } from '../core/types';

export const puff: GrainVariant = {
  // A smoke puff: grains billow out of the view, swell, then thin away.
  grain: 3.5, spread: 0.6, jitter: 0.18, extra: 4,
  timing: (g, P) => ({ delay: (g.lx / P.w) * 0.45 + g.r1 * 0.2, life: 0.55 }),
  prepare(d, stride, count, P) {
    const sc = cloudScale(P);
    for (let i = 0; i < count; i++) {
      const k = i * stride, ang = d[k + 3] * Math.PI * 2, dist = (26 + d[k + 4] * 92) * sc;
      d[k + 8] = Math.cos(ang) * dist;
      d[k + 9] = Math.sin(ang) * dist - 14 * sc;
      d[k + 10] = 0.5 + d[k + 5] * 0.9;
      d[k + 11] = (d[k + 3] - 0.5) * 3;
    }
  },
  step(o, t, d, k) {
    const e = eo(t);
    o.cx += d[k + 8] * e;
    o.cy += d[k + 9] * e;
    o.s = (1 + d[k + 10] * Math.min(1, t * 2.2) * 0.8) * (1 - ss(Math.max(0, (t - 0.45) / 0.55)));
    o.rot = d[k + 11] * e;
    // Smoke stays readable while it rises, then burns off in the last stretch. The grains start as
    // the view itself, so nothing may fade them in: a ramp here blanks the card on the first frame
    // of an exit and again on the last frame of a reversed entrance.
    o.a = 1 - ss(Math.max(0, (t - 0.42) / 0.58));
  },
};
