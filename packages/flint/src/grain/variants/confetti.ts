import { eo, ss } from '../core/easing';
import type { GrainVariant } from '../core/types';

export const confetti: GrainVariant = {
  // Celebration: the view bursts into bits that spin up, then flutter down.
  grain: 5, spread: 0.5, jitter: 0.15, extra: 4, tint: 'dominant',
  timing: (g) => ({ delay: g.r1 * 0.25, life: 0.75 }),
  prepare(d, stride, count, P) {
    const spread = Math.min(2, Math.max(0.4, P.n0 || 1));
    for (let i = 0; i < count; i++) {
      const k = i * stride, ang = -Math.PI / 2 + (d[k + 3] - 0.5) * 1.6 * spread, speed = 70 + d[k + 4] * 150;
      d[k + 8] = Math.cos(ang) * speed;
      d[k + 9] = Math.sin(ang) * speed;
      d[k + 10] = (d[k + 5] - 0.5) * 14 * (0.8 + d[k + 3] * 0.6);
      d[k + 11] = d[k + 4] * 0.9;
    }
  },
  step(o, t, d, k) {
    const e = eo(t), fall = t * t;
    o.cx += d[k + 8] * e + Math.sin(t * (7 + d[k + 4] * 6) + d[k + 5] * 6.28) * 7 * t;
    o.cy += d[k + 9] * e + 150 * fall;
    o.rot = d[k + 10] * t;
    o.s = 1 - 0.15 * t;
    // Both the recolour and the facet shade belong to the flight: held at a constant they sit on the
    // first frame of an exit and the last frame of an entrance, where the burst owes the untouched view.
    o.k = d[k + 11] * e;
    // Paper catches the light as it turns, the shade keeps the bits from flattening into dots.
    o.shade = 1 - (1 - (0.75 + 0.25 * Math.sin(t * 11 + d[k + 4] * 6.28))) * e;
    o.a = 1 - ss(Math.max(0, (t - 0.45) / 0.55));
  },
};
