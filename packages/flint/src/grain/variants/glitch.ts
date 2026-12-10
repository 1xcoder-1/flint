import { ss } from '../core/easing';
import type { GrainVariant } from '../core/types';

export const glitch: GrainVariant = {
  // A bad frame: whole columns tear out of place and keep RE-jumping to new offsets on hard
  // cuts (no smooth motion, no gravity) — zap owns the scanline, this owns the tear.
  grain: 6, spread: 0.55, jitter: 0.06, extra: 2, tint: 'dominant',
  timing: (g, P) => ({ delay: (g.lx / P.w) * 0.62 + g.r1 * 0.28, life: 0.3 }),
  prepare(d, stride, count, P) {
    // Two deterministic per-column offsets: the frame cuts between them, never slides.
    for (let i = 0; i < count; i++) {
      const k = i * stride, col = Math.floor(d[k] / P.grain);
      const h = Math.sin(col * 127.1 + 311.7) * 43758.5453, r1 = h - Math.floor(h);
      const h2 = Math.sin(col * 269.5 + 183.3) * 28011.13, r2 = h2 - Math.floor(h2);
      d[k + 8] = (r1 - 0.5) * 240 * (P.n0 > 0 ? P.n0 : 1); // first tear
      d[k + 9] = (r2 - 0.5) * 240 * (P.n0 > 0 ? P.n0 : 1); // second tear: it re-jumps, not returns
    }
  },
  step(o, t, d, k, P) {
    const stepN = Math.floor(t * 4); // four hard cuts per grain life
    const q = stepN / 4;
    // The first cut is the frame itself and the tears start on the second, or the burst opens on an
    // already broken view and a reversed entrance lands broken instead of handing the real one back.
    o.cx += stepN === 0 ? 0 : stepN === 1 ? d[k + 8] : stepN === 2 ? d[k + 9] : stepN === 3 ? d[k + 8] * 1.4 : d[k + 9] * -0.7;
    o.cy += stepN >= 2 ? (Math.floor(d[k + 1] / P.grain) % 2 ? 1 : -1) * 8 * q : 0; // last cuts: row shear
    o.s = 1 - 0.15 * q;
    o.a = 1 - ss(Math.max(0, (t - 0.75) / 0.25));
    const flash = Math.sin(t * 46 + d[k + 5] * 6.28) > 0.55 ? 1 : 0;
    o.k = (stepN === 0 ? 0 : flash) * (1 - q) * 0.7;
  },
};
