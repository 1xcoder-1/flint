import { ss } from '../core/easing';
import type { GrainVariant } from '../core/types';

export const popcorn: GrainVariant = {
  // Kernels pop where they sit — a straight vertical hop with squash and stretch and one small
  // bounce, not the fan launch confetti uses.
  grain: 5, spread: 0.5, jitter: 0.14, extra: 3,
  timing: (g, P) => ({ delay: (g.ly / P.h) * 0.12 + g.r1 * 0.45, life: 0.62 }),
  prepare(d, stride, count, P) {
    const pop = P.n0 > 0 ? P.n0 : 1;
    for (let i = 0; i < count; i++) {
      const k = i * stride;
      d[k + 8] = -(220 + d[k + 4] * 240) * pop; // straight up
      d[k + 9] = (d[k + 3] - 0.5) * 34; // only a nudge sideways
      d[k + 10] = 0.7 + d[k + 5] * 0.6; // bounce strength
    }
  },
  step(o, t, d, k) {
    const G = 620, v = -d[k + 8]; // upward launch speed
    const tLand = (2 * v) / G; // when the hop comes back down
    let y = d[k + 8] * t + 0.5 * G * t * t;
    let bounce = 0;
    if (tLand > 0 && tLand < 1 && t > tLand) {
      const q = (t - tLand) / (1 - tLand); // one smaller bounce, decaying
      bounce = -Math.sin(q * Math.PI) * 46 * d[k + 10] * (1 - q);
      y = 0;
    }
    o.cy += Math.min(y, 240) + bounce;
    o.cx += d[k + 9] * t;
    // Squash on the hop, stretch at the apex — the cartoon pop, unique to this preset. It rides the
    // launch: a kernel still in the pan is a whole grain, or the view opens 15% undersized.
    const air = Math.max(0, 1 - Math.abs(y) / 120);
    o.s = 1 + (0.22 * Math.sin(Math.min(1, t * 2) * Math.PI) - 0.15 * air) * Math.min(1, t * 3);
    o.rot = d[k + 9] * 0.02 * t;
    o.a = 1 - ss(Math.max(0, (t - 0.62) / 0.38));
  },
};
