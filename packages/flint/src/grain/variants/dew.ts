import { eo } from '../core/easing';
import type { GrainVariant } from '../core/types';

export const dew: GrainVariant = {
  // Condensation as liquid: beads swell from nothing and MERGE into each other (metaball goo),
  // the surface runs wet before it settles. No twinkle, no pop — that is sparkle's job.
  grain: 3, natural: 'in', spread: 0.4, jitter: 0.06, goo: 1.7,
  timing: (g) => ({ delay: g.r1 * 0.62, life: 0.42 }),
  step(o, t) {
    if (t >= 1) { o.a = 1; return; }
    const bead = eo(Math.min(1, t * 1.4)); // grows like a bead filling, no overshoot
    o.s = 0.05 + 0.95 * bead;
    o.cy += (1 - bead) * -3; // beads bow up before the surface flattens
    o.a = Math.min(1, t * 3);
  },
};
