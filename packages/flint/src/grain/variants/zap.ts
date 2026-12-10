import type { GrainVariant } from '../core/types';

export const zap: GrainVariant = {
  // Electric: the rows scan downward, every grain jumping in steps and flickering.
  grain: 3, spread: 0.5, jitter: 0.14, extra: 2, tint: 'dominant',
  timing: (g, P) => ({ delay: (g.row / Math.max(1, P.rows - 1)) * 0.5 + g.r1 * 0.08, life: 0.3 }),
  prepare(d, stride, count) {
    for (let i = 0; i < count; i++) {
      const k = i * stride;
      d[k + 8] = (d[k + 3] - 0.5) * 44;
      d[k + 9] = 5 + d[k + 4] * 24;
    }
  },
  step(o, t, d, k, P) {
    // Flicker knob: more steps per grain life reads as a hotter discharge.
    const steps = Math.max(3, Math.round(5 + ((P.n0 || 1) - 1) * 5));
    const q = Math.floor(t * steps) / steps;
    const hot = Math.sin(t * 40 + d[k + 5] * 6.28) > 0 ? 1 : 0.78;
    // Both the dimming and the tint ride the grain's travel. Fixed at frame 0 they would open the
    // burst on a half-lit, half-tinted checkerboard instead of the view, and land the same way.
    const spark = Math.sin(Math.min(1, t) * Math.PI);
    const flick = 1 - (1 - hot) * spark;
    o.cx += d[k + 8] * q * flick;
    o.cy -= d[k + 9] * q * (0.6 + 0.4 * flick);
    o.s = 1 - 0.4 * q;
    o.k = spark * flick;
    o.a = (1 - q * q) * flick;
  },
};
