import { eo, ss } from '../core/easing';
import type { GrainVariant } from '../core/types';

export const phosphor: GrainVariant = {
  // A CRT turned off, in its real three beats: the picture collapses VERTICALLY onto the line,
  // the line then collapses HORIZONTALLY to a hot dot, the dot holds, flashes and dies.
  grain: 3, ownsOrigin: true, extra: 2, tint: 'paper',
  timing: (g, P) => ({ delay: (Math.abs(g.ly - P.oy) / (P.maxR || 1)) * 0.18 + g.r1 * 0.05, life: 0.62 }),
  prepare(d, stride, count, P) {
    for (let i = 0; i < count; i++) {
      const k = i * stride;
      d[k + 8] = d[k] - P.ox; // horizontal distance to the tube's centre line
      d[k + 9] = (d[k + 3] - 0.5) * 26;
    }
  },
  step(o, t, d, k, P) {
    const vert = eo(Math.min(1, t * 2.2)); // beat 1: squash onto the line
    const horiz = ss(Math.max(0, (t - 0.4) / 0.35)); // beat 2: the line narrows to a dot
    o.cy += (P.oy - d[k + 1]) * vert;
    o.cx += d[k + 9] * vert * 0.4 - d[k + 8] * horiz; // every grain walks to the centre x
    const die = ss(Math.max(0, (t - 0.72) / 0.28)); // beat 3: the dot flashes and dies
    o.s = (1 - 0.5 * vert) * (1 - 0.55 * horiz) * (1 + 0.5 * Math.sin(Math.min(1, t * 1.4) * Math.PI) * horiz);
    o.k = Math.min(1, (vert * 0.7 + horiz * 0.9) * (P.n0 > 0 ? Math.min(2, P.n0) : 1));
    o.a = (1 - die) * (t > 0.72 ? 0.85 + 0.3 * Math.sin((t - 0.72) * 40) : 1);
  },
};
