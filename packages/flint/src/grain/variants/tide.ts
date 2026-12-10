import { eo, ss } from '../core/easing';
import type { GrainVariant } from '../core/types';

export const tide: GrainVariant = {
  // A wave in the water sense: the view arrives BENT — one crest travels across it as it lands —
  // instead of sliding in flat like sink or converging like gather.
  grain: 3, natural: 'in', spread: 0.4, jitter: 0.08, extra: 2,
  timing: (g, P) => ({ delay: (g.lx / P.w) * 0.5 + g.r1 * 0.06, life: 0.5 }),
  prepare(d, stride, count, P) {
    for (let i = 0; i < count; i++) {
      const k = i * stride, cx = d[k] / P.w; // 0..1 across the view
      d[k + 8] = (1 - cx) * 46 + 24; // travel distance shrinks as the crest advances
      d[k + 9] = Math.sin(cx * Math.PI) * (P.h * 0.22 + 26); // the crest: tall mid-view, flat at the ends
    }
  },
  step(o, t, d, k) {
    if (t >= 1) { o.a = 1; return; }
    const v = 1 - eo(t);
    o.cx += d[k + 8] * v;
    o.cy += d[k + 9] * v * v; // the bend straightens late: the crest visibly travels
    o.rot = (d[k + 5] - 0.5) * 1.8 * v;
    o.a = ss(Math.min(1, t * 2.4));
  },
};
