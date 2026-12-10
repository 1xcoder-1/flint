import { eo, ss } from '../core/easing';
import { maxTargetDist } from '../core/math';
import type { GrainVariant } from '../core/types';

export const stream: GrainVariant = {
  grain: 3.5, natural: 'both', extra: 4,
  timing: (g, P) => ({ delay: (Math.hypot(P.x + g.lx - P.tx, P.y + g.ly - P.ty) / maxTargetDist(P)) * 0.45 + g.r1 * 0.15, life: 0.5 }),
  prepare(d, stride, count, P) {
    const jx = P.tw > 0 ? Math.min(P.tw * 0.5, 14) : 6, jy = P.th > 0 ? Math.min(P.th * 0.5, 14) : 6;
    for (let i = 0; i < count; i++) {
      const k = i * stride;
      const p0x = P.x + d[k], p0y = P.y + d[k + 1], r2 = d[k + 3], r3 = d[k + 4], r4 = d[k + 5];
      const ex = P.tx + (r2 - 0.5) * jx, ey = P.ty + (r3 - 0.5) * jy;
      const dx = p0x - ex, dy = p0y - ey, D = Math.sqrt(dx * dx + dy * dy) || 1;
      const near = Math.min(1, 0.35 + D / 450);
      let c1x, c1y;
      if (P.dir === 0) {
        c1x = (p0x + ex) / 2 + (r4 - 0.5) * 120 * near;
        c1y = Math.min(p0y, ey) - (80 + r2 * 120) * near;
      } else {
        const side = (r4 - 0.5) * Math.min(D, 320) * 0.7;
        c1x = (p0x + ex) / 2 + (-dy / D) * side;
        c1y = (p0y + ey) / 2 + (dx / D) * side - (20 + r2 * 60) * near;
      }
      d[k + 8] = c1x; d[k + 9] = c1y; d[k + 10] = ex; d[k + 11] = ey;
    }
  },
  step(o, t, d, k, P) {
    const rx = P.x + d[k], ry = P.y + d[k + 1], c1x = d[k + 8], c1y = d[k + 9], ex = d[k + 10], ey = d[k + 11], r4 = d[k + 5];
    if (P.dir === 0) {
      const u = ss(t), v = 1 - u;
      o.cx = v * v * rx + 2 * v * u * c1x + u * u * ex;
      o.cy = v * v * ry + 2 * v * u * c1y + u * u * ey;
      o.s = 1 - 0.7 * u;
      o.rot = (r4 - 0.5) * 8 * u;
      o.a = t < 0.9 ? 1 : (1 - t) * 10;
      return;
    }
    if (t >= 1) { o.a = 1; return; }
    const u = eo(t), v = 1 - u;
    o.cx = v * v * ex + 2 * v * u * c1x + u * u * rx;
    o.cy = v * v * ey + 2 * v * u * c1y + u * u * ry;
    o.s = 0.3 + 0.7 * u;
    o.rot = (r4 - 0.5) * 8 * v;
    o.a = ss(Math.min(1, t * 4));
  },
};
