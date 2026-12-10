import type { EffectExample } from "./types";
import { effectDust } from "./dust";
import { effectSand } from "./sand";
import { effectEmber } from "./ember";
import { effectPixel } from "./pixel";
import { effectVortex } from "./vortex";
import { effectShatter } from "./shatter";
import { effectStream } from "./stream";
import { effectPuff } from "./puff";
import { effectShred } from "./shred";
import { effectCrush } from "./crush";
import { effectRipple } from "./ripple";
import { effectCrumble } from "./crumble";
import { effectSweep } from "./sweep";
import { effectEvaporate } from "./evaporate";
import { effectAsh } from "./ash";
import { effectGlitch } from "./glitch";
import { effectFrost } from "./frost";
import { effectScatter } from "./scatter";
import { effectGather } from "./gather";
import { effectRain } from "./rain";
import { effectPrint } from "./print";
import { effectSparkle } from "./sparkle";
import { effectSink } from "./sink";
import { effectUnfold } from "./unfold";
import { effectBloom } from "./bloom";
import { effectDew } from "./dew";
import { effectWeave } from "./weave";
import { effectTide } from "./tide";
import { effectSnap } from "./snap";
import { effectFling } from "./fling";
import { effectCharge } from "./charge";
import { effectMorph } from "./morph";
import { effectZap } from "./zap";
import { effectIris } from "./iris";
import { effectBlinds } from "./blinds";
import { effectTunnel } from "./tunnel";
import { effectPhosphor } from "./phosphor";
import { effectPeel } from "./peel";
import { effectMelt } from "./melt";
import { effectConfetti } from "./confetti";
import { effectFizz } from "./fizz";
import { effectPopcorn } from "./popcorn";

/**
 * The 42 effects, in the same groups and with the same usage examples as the
 * upstream docs this was adapted from (MIT, © 2026 Rayan Selmi). Adapted to
 * Flint's web React API: package name, DOM elements and pointer events.
 * One data file per effect lives next to this index.
 */
export type { EffectExample };

export const EFFECT_GROUPS = [
  "Exits", "Entrances", "Gestures", "Special", "Casual",
] as const;

export const EFFECTS: EffectExample[] = [
  effectDust, // dust
  effectSand, // sand
  effectEmber, // ember
  effectPixel, // pixel
  effectVortex, // vortex
  effectShatter, // shatter
  effectStream, // stream
  effectPuff, // puff
  effectShred, // shred
  effectCrush, // crush
  effectRipple, // ripple
  effectCrumble, // crumble
  effectSweep, // sweep
  effectEvaporate, // evaporate
  effectAsh, // ash
  effectGlitch, // glitch
  effectFrost, // frost
  effectScatter, // scatter
  effectGather, // gather
  effectRain, // rain
  effectPrint, // print
  effectSparkle, // sparkle
  effectSink, // sink
  effectUnfold, // unfold
  effectBloom, // bloom
  effectDew, // dew
  effectWeave, // weave
  effectTide, // tide
  effectSnap, // snap
  effectFling, // fling
  effectCharge, // charge
  effectMorph, // morph
  effectZap, // zap
  effectIris, // iris
  effectBlinds, // blinds
  effectTunnel, // tunnel
  effectPhosphor, // phosphor
  effectPeel, // peel
  effectMelt, // melt
  effectConfetti, // confetti
  effectFizz, // fizz
  effectPopcorn, // popcorn
];

export const effectBySlug = (slug: string) => EFFECTS.find((e) => e.slug === slug);
