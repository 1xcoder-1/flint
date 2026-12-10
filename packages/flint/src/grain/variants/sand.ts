import { ss } from '../core/easing';
import type { GrainVariant } from '../core/types';

/** Clamped smoothstep: ss climbs back down past 1, so every fade ramp needs the upper clamp. */
const ramp = (t: number) => ss(Math.min(1, Math.max(0, t)));

export const sand: GrainVariant = {
  // Hourglass: the throat opens in the MIDDLE — centre columns start pouring first, edge columns
  // drain last, and every stream pinches inward toward the axis while accelerating straight down.
  // No sideways fan (drop), no gust (dust), no tumble — pure symmetric convergence + fall.
  //
  // A falling stream only reads as sand while it keeps moving. If every grain shares one terminal
  // y AND is still opaque when it gets there, the burst freezes into a hard horizontal rule under
  // the element for the rest of the timeline: 28k grains on one row. Two things fix that, and the
  // pour itself stays untouched — same throat, same delay field, same life, same solid sheet.
  //   1. a late per-grain overshoot, so the tail spreads through depth instead of collapsing
  //   2. alpha that lands on exactly 0 at t = 1, which is also where motion stops
  //      (the runner culls anything at o.a <= 0.01, so nothing can come to rest on screen).
  grain: 2.5,
  extra: 3,
  timing: (g, P) => ({
    delay: Math.abs(g.lx / P.w - 0.5) * 0.45 + (1 - g.ly / P.h) * 0.12,
    life: 0.6,
  }),
  prepare(d, stride, count, P) {
    for (let i = 0; i < count; i++) {
      const k = i * stride;
      // Shared floor, so the sheet stays one piece while it pours.
      d[k + 8] = P.h + 80 - d[k + 1];
      // Overshoot applied only in the last beat (t^5): 4 px of extra depth halfway down, up to
      // 150 px at the floor. The tail spreads through depth instead of stacking onto one row.
      d[k + 9] = d[k + 3] * 150;
      // Per-grain fade start, 0.86 to 0.96 of the grain's own life. The ramp below is normalised
      // to (1 - fade), so alpha lands on exactly 0 at t = 1.
      d[k + 10] = 0.86 + d[k + 4] * 0.1;
    }
  },
  step(o, t, d, k, P) {
    const fade = d[k + 10];
    const e = t * t;
    o.cx += (P.w / 2 - d[k]) * ramp(t * 1.35) * 0.62; // pinch toward the throat, streams stay readable
    o.cy += d[k + 8] * e + d[k + 9] * e * e * t; // accelerate clean through the floor, then spread
    o.s = 1 - 0.3 * e; // thin the stream slightly, no spin
    o.a = 1 - ramp((t - fade) / (1 - fade)); // the runner culls at o.a <= 0.01, so nothing parks on screen
  },
};
