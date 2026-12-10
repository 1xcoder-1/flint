import { ss } from '../core/easing';
import type { GrainVariant } from '../core/types';

export const ash: GrainVariant = {
  // Dead embers letting go: flakes detach on their own beat and FLUTTER down — a side-to-side
  // sway that widens as they fall, a snap-turn at each swing, no wind drift at all.
  grain: 3.5, spread: 0.55, jitter: 0.12, tint: 'paper', extra: 2,
  // The stagger budget is end(1.2) minus life(0.55): 0.18 + 0.12 + 0.35 = 0.65. Any wider and the
  // late flakes are still 80% opaque when the burst is deleted, so they pop instead of settling.
  timing: (g, P) => ({ delay: (g.lx / P.w) * 0.18 + (g.ly / P.h) * 0.12 + g.r1 * 0.35, life: 0.55 }),
  prepare(d, stride, count) {
    for (let i = 0; i < count; i++) {
      const k = i * stride;
      d[k + 8] = 1.6 + d[k + 3] * 2.6; // sway frequency per flake
      d[k + 9] = d[k + 4] * 6.28; // sway phase
    }
  },
  step(o, t, d, k) {
    const fall = 1 - (1 - t) * (1 - t); // terminal velocity: steady, not accelerating like sand
    // The sway is measured from the flake's own resting phase, so the burst opens on the untouched
    // view instead of a card whose flakes have all been nudged sideways and tipped edge-on.
    const base = Math.sin(d[k + 9]);
    const swing = (Math.sin(t * d[k + 8] * 6.28 + d[k + 9]) - base) / (1 + Math.abs(base));
    o.cx += swing * (7 + 16 * t); // the sway widens as the flake settles
    o.cy += 130 * fall;
    o.rot = Math.round(swing) * 1.35 + (d[k + 5] - 0.5) * 0.4 * t; // edge-on snap-turns at each swing
    o.k = 0.55 * Math.min(1, t * 2); // cools to the pale tint early, then holds
    o.s = 1 - 0.25 * t;
    o.a = 1 - ss(Math.max(0, (t - 0.5) / 0.5));
  },
};
