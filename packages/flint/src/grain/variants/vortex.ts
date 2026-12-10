import type { GrainVariant } from '../core/types';

export const vortex: GrainVariant = {
  grain: 3,
  timing: (g, P) => {
    const dx = g.lx - P.w / 2, dy = g.ly - P.h / 2;
    return { delay: (1 - Math.sqrt(dx * dx + dy * dy) / P.maxR) * 0.55 + g.r1 * 0.1, life: 0.55 };
  },
  step(o, t, d, k, P) {
    const dx = d[k] - P.w / 2, dy = d[k + 1] - P.h / 2;
    const e = t * t, r0 = Math.sqrt(dx * dx + dy * dy), an0 = Math.atan2(dy, dx);
    const an = an0 + e * (2.5 + d[k + 3] * 1.5), rr = r0 * (1 - e);
    o.cx = P.x + P.w / 2 + Math.cos(an) * rr;
    o.cy = P.y + P.h / 2 + Math.sin(an) * rr;
    o.s = 1 - t * 0.6;
    o.rot = an - an0;
  },
};
