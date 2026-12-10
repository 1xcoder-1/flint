import { eo, ss } from '../core/easing';
import type { GrainVariant } from '../core/types';

export const tunnel: GrainVariant = {
  // The view drops through its own centre: grains shrink to a far point, then rush back past you.
  grain: 3, ownsOrigin: true, extra: 3,
  timing: (g, P) => ({ delay: (Math.hypot(g.lx - P.ox, g.ly - P.oy) / (P.maxD || 1)) * 0.5 + g.r1 * 0.1, life: 0.5 }),
  prepare(d, stride, count, P) {
    for (let i = 0; i < count; i++) {
      const k = i * stride;
      d[k + 8] = d[k] - P.ox;
      d[k + 9] = d[k + 1] - P.oy;
      d[k + 10] = (d[k + 5] - 0.5) * 4;
    }
  },
  step(o, t, d, k, P) {
    // Two legs: back to the vanishing point (zoom 1 -> 0.08), then the return pass (0.08 -> 2.6).
    const depth = P.n0 > 0 ? P.n0 : 1;
    let zoom;
    if (t < 0.5) zoom = 1 - eo(t / 0.5) * 0.92;
    else {
      const q = (t - 0.5) / 0.5;
      zoom = 0.08 + ((Math.exp(q * 4.4) - 1) / (Math.exp(4.4) - 1)) * (2.6 * depth - 0.08);
    }
    o.cx = P.x + P.ox + d[k + 8] * zoom;
    o.cy = P.y + P.oy + d[k + 9] * zoom;
    // Per-grain size noise sells the depth rush but must not survive at zoom 1, or the resting
    // mosaic is a +-10% speckle of the view and the handover back to the DOM shimmers.
    const near = Math.min(1, Math.abs(zoom - 1) * 2);
    o.s = Math.min(2.4, zoom) * (1 - near * (0.1 - d[k + 3] * 0.2));
    o.rot = d[k + 10] * (zoom - 1);
    o.a = 1 - ss(Math.max(0, (t - 0.82) / 0.18));
  },
};
