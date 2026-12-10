import { eo, ss } from '../core/easing';
import type { GrainVariant } from '../core/types';

export const ember: GrainVariant = {
  // Grass fire: the flame front burns UP from the bottom row (dust sweeps sideways — this climbs).
  // Each grain flares white-hot, rides a DECELERATING convection rise (eo, not t^2: embers stall
  // in the updraft instead of surging), wobbles only a hair laterally, and shrinks to a black dot.
  grain: 3, spread: 0.25, jitter: 0.05, tint: 'dominant', extra: 1,
  timing: (g, P) => ({ delay: (1 - g.ly / P.h) * 0.55, life: 0.5 }),
  prepare(d, stride, count) {
    // Column-locked wobble: neighbours in a column sway together like one convection cell.
    for (let i = 0; i < count; i++) {
      const k = i * stride;
      d[k + 8] = Math.sin(d[k] * 0.35 + d[k + 5] * 6.28);
    }
  },
  step(o, t, d, k, P) {
    const u = eo(Math.min(1, t * 1.15)); // launch fast, stall high — buoyant, not ballistic
    o.cy -= (60 + P.h * 0.45) * u + (d[k + 4] - 0.5) * 30 * u;
    o.cx += d[k + 8] * 10 * Math.sin(t * 5 + d[k + 5] * 6.28) * u; // heat-cell sway
    o.rot = 0; // embers do not tumble — dust owns rotation
    o.k = (t < 0.1 ? t / 0.1 : Math.max(0.3, 1 - (t - 0.1) / 0.5)) * 0.9; // flare, then a hot afterglow
    o.a = 1 - ss(Math.max(0, (t - 0.88) / 0.12)); // full strength while it rises, then a wink, not a pop
    o.s = 1 - ss(t) * 0.8;
  },
};
