import { ss } from '../core/easing';
import type { GrainVariant } from '../core/types';

export const scatter: GrainVariant = {
  // A detonation: everything leaves on ONE beat (no radial wave like snap), each piece with its
  // own speed, tumbling hard; gravity only collects the slow pieces at the very end.
  grain: 4, ownsOrigin: true, extra: 3,
  timing: (g) => ({ delay: g.r1 * 0.1, life: 0.72 }),
  prepare(d, stride, count, P) {
    const throwK = (P.n0 > 0 ? P.n0 : 1) * 1.1;
    for (let i = 0; i < count; i++) {
      const k = i * stride;
      const dx = d[k] - P.ox, dy = d[k + 1] - P.oy, dist = Math.hypot(dx, dy) || 1;
      // Wide speed spread: some pieces barely nudge, others fly off frame — snap has none of this.
      const speed = (30 + Math.pow(d[k + 4], 2.2) * 520) * throwK;
      d[k + 8] = (dx / dist) * speed + (d[k + 3] - 0.5) * 90;
      d[k + 9] = (dy / dist) * speed - 60 - d[k + 3] * 120;
      d[k + 10] = (d[k + 5] - 0.5) * 22; // hard tumble
    }
  },
  step(o, t, d, k) {
    const e = 1 - (1 - t) * (1 - t);
    o.cx += d[k + 8] * e;
    o.cy += d[k + 9] * e + 620 * t * t * t; // gravity comes late, only the slow pieces drop
    o.rot = d[k + 10] * e;
    o.s = 1 - 0.3 * t;
    o.a = 1 - ss(Math.max(0, (t - 0.45) / 0.55));
  },
};
