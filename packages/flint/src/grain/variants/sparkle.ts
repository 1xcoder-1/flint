import { backOut, ss } from '../core/easing';
import { cloudScale } from '../core/math';
import type { GrainVariant } from '../core/types';

export const sparkle: GrainVariant = {
  // Twinkles in: each grain pops into place on its own beat, flickering.
  grain: 2.5, natural: 'in', spread: 0.5, jitter: 0.1, extra: 2,
  timing: (g) => ({ delay: g.r1 * 0.7, life: 0.3 }),
  prepare(d, stride, count, P) {
    const sc = cloudScale(P);
    for (let i = 0; i < count; i++) {
      const k = i * stride, ang = d[k + 3] * Math.PI * 2, dist = (18 + d[k + 4] * 64) * sc;
      d[k + 8] = Math.cos(ang) * dist;
      d[k + 9] = Math.sin(ang) * dist;
    }
  },
  step(o, t, d, k) {
    if (t >= 1) { o.a = 1; return; }
    const pop = backOut(t), cloud = 1 - pop;
    o.cx += d[k + 8] * cloud;
    o.cy += d[k + 9] * cloud;
    o.s = 0.35 + 0.65 * pop + 0.22 * Math.sin(t * Math.PI * 3);
    o.rot = (d[k + 5] - 0.5) * 3 * cloud;
    o.a = ss(Math.min(1, t * 2)) * (0.55 + 0.45 * Math.abs(Math.sin(t * 9 + d[k + 4] * 6.28)));
  },
};
