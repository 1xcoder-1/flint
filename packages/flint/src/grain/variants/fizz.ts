import { ss } from '../core/easing';
import type { GrainVariant } from '../core/types';

export const fizz: GrainVariant = {
  // Carbonation: grains jitter in place, then pop straight up and blink out.
  grain: 3, spread: 0.5, jitter: 0.14, extra: 2,
  timing: (g) => ({ delay: g.r1 * 0.55, life: 0.3 }),
  prepare(d, stride, count) {
    for (let i = 0; i < count; i++) {
      const k = i * stride;
      d[k + 8] = (d[k + 3] - 0.5) * 12;
      d[k + 9] = 80 + d[k + 4] * 180;
    }
  },
  step(o, t, d, k) {
    const hold = Math.min(1, t * 2.4) * (1 - t);
    // Measured from the phase each grain starts on, so the shake begins at zero and the burst opens
    // on a still view rather than one already jittered out of alignment.
    o.cx += (Math.sin(t * 44 + d[k + 5] * 6.28) - Math.sin(d[k + 5] * 6.28)) * 2.4 * (1 - t) + d[k + 8] * hold * 0.4;
    if (t > 0.4) {
      const q = (t - 0.4) / 0.6;
      o.cy -= d[k + 9] * q * q;
      o.s = 1 - 0.45 * q;
    }
    o.a = 1 - ss(Math.max(0, (t - 0.35) / 0.65));
  },
};
