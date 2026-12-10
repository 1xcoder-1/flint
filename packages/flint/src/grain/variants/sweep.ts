import { ss } from '../core/easing';
import type { GrainVariant } from '../core/types';

export const sweep: GrainVariant = {
  // A gust crosses the view from the leading edge: grains lift into an arc and slide out.
  grain: 4, spread: 0.55, jitter: 0.1, extra: 4,
  timing: (g, P) => ({ delay: (1 - g.lx / P.w) * 0.4 + (g.ly / P.h) * 0.12 + g.r1 * 0.08, life: 0.45 }),
  prepare(d, stride, count) {
    for (let i = 0; i < count; i++) {
      const k = i * stride;
      d[k + 8] = 130 + d[k + 3] * 220;
      d[k + 9] = 40 + d[k + 4] * 90;
      d[k + 10] = 30 + d[k + 5] * 70;
      d[k + 11] = (d[k + 4] - 0.5) * 5;
    }
  },
  step(o, t, d, k) {
    const e = t * t;
    o.cx += d[k + 8] * e;
    o.cy += -d[k + 9] * Math.sin(t * Math.PI) + d[k + 10] * e;
    o.rot = d[k + 11] * e;
    o.s = 1 - 0.35 * t;
    o.a = 1 - ss(Math.max(0, (t - 0.3) / 0.7));
  },
};
