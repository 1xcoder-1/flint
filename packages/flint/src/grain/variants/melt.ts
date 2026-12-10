import { ss } from '../core/easing';
import type { GrainVariant } from '../core/types';

export const melt: GrainVariant = {
  // Warm wax: sag + drips on one global clock.
  grain: 3, extra: 3, end: 1.2, ownsOrigin: true, goo: 2.6,
  duration: () => 1800,
  timing: () => ({ delay: 0, life: 1.2 }),
  prepare(d, stride, count, P) {
    const ph = Math.random() * Math.PI * 2;
    const drips = 3 + Math.floor(Math.random() * 4), dx: number[] = [], da: number[] = [], dw: number[] = [];
    for (let j = 0; j < drips; j++) { dx.push(((j + 0.25 + Math.random() * 0.5) / drips) * P.w); da.push(0.55 + Math.random() * 0.45); dw.push(5 + Math.random() * 7); }
    for (let i = 0; i < count; i++) {
      const k = i * stride, x = d[k];
      d[k + 8] = 0.55 + 0.45 * (0.5 + 0.5 * Math.sin((x / P.w) * 5.2 + ph));
      let best = 0, off = 0;
      for (let j = 0; j < drips; j++) {
        const g = da[j] * Math.exp(-((x - dx[j]) ** 2) / (2 * dw[j] * dw[j]));
        if (g > best) { best = g; off = dx[j] - x; }
      }
      d[k + 9] = best; d[k + 10] = off;
    }
  },
  step(o, t, d, k, P) {
    const v = d[k + 1] / P.h, e = t * t * (1.6 - 0.6 * t), sag = d[k + 8], drip = d[k + 9];
    const v15 = v * Math.sqrt(v), v4 = v * v * v * v;
    const A = P.h * 0.55 * sag, B = (P.h * 1.6 + 160) * drip;
    o.cy += e * (A * v15 + B * v4) + 14 * e * sag;
    o.cx += d[k + 10] * 0.45 * e * drip * v4;
    o.a = 1;
    // Grow each grain with the local stretch (d dy / d ly) so the flow stays continuous.
    const stretch = 1 + (e * (A * 1.5 * Math.sqrt(v) + B * 4 * v * v * v)) / P.h;
    o.s = Math.min(3.2, stretch) * (t < 0.72 ? 1 : 1 - ss((t - 0.72) / 0.28));
  },
};
