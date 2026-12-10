import { ss } from '../core/easing';
import type { GrainVariant } from '../core/types';

export const blinds: GrainVariant = {
  // Slats flip shut from the top: each row turns over with a dark crease and a light edge. The
  // row order is the whole point, so blinds ignores `origin` and keeps its own stagger.
  grain: 4, spread: 0.35, jitter: 0.04, extra: 1, tint: 'paper', ownsOrigin: true,
  timing: (g, P) => ({
    delay: (g.row / Math.max(1, P.rows - 1)) * 0.5 * Math.min(1.5, Math.max(0.3, P.n0 || 1)) + g.r1 * 0.04,
    life: 0.35,
  }),
  prepare(d, stride, count) {
    for (let i = 0; i < count; i++) d[i * stride + 8] = (d[i * stride + 4] - 0.5) * 5;
  },
  step(o, t, d, k) {
    const turn = Math.sin(Math.min(1, t) * Math.PI);
    o.cy += d[k + 8] * t;
    o.s = 1 - 0.55 * ss(t);
    // The slat darkens as it rolls away. The crease belongs to the turn, not to the resting face:
    // shading it at t = 0 opens the burst on a whole view that is half black.
    o.dark = 0.5 * ss(t);
    o.k = 0.5 * Math.pow(turn, 0.6);
    o.a = 1 - ss(Math.max(0, (t - 0.55) / 0.45));
  },
};
