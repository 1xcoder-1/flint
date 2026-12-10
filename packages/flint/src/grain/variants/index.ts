import type { Variant } from '../core/types';
import { dust } from './dust';
import { sand } from './sand';
import { ember } from './ember';
import { pixel } from './pixel';
import { vortex } from './vortex';
import { snap } from './snap';
import { fling } from './fling';
import { stream } from './stream';
import { gather } from './gather';
import { rain } from './rain';
import { print } from './print';
import { charge } from './charge';
import { peel } from './peel';
import { melt } from './melt';
import { puff } from './puff';
import { shred } from './shred';
import { crush } from './crush';
import { sparkle } from './sparkle';
import { sink } from './sink';
import { zap } from './zap';
import { ripple } from './ripple';
import { crumble } from './crumble';
import { sweep } from './sweep';
import { evaporate } from './evaporate';
import { unfold } from './unfold';
import { bloom } from './bloom';
import { iris } from './iris';
import { blinds } from './blinds';
import { confetti } from './confetti';
import { fizz } from './fizz';
import { ash } from './ash';
import { glitch } from './glitch';
import { frost } from './frost';
import { scatter } from './scatter';
import { dew } from './dew';
import { weave } from './weave';
import { tide } from './tide';
import { tunnel } from './tunnel';
import { phosphor } from './phosphor';
import { popcorn } from './popcorn';
import { shatter } from './shatter';

export const VARIANTS: Record<string, Variant> = {
  dust, sand, ember, pixel, vortex, snap, fling, stream, gather, rain, print, charge, peel, melt,
  puff, shred, crush, sparkle, sink, zap, ripple, crumble, sweep, evaporate,
  unfold, bloom, iris, blinds, confetti, fizz,
  ash, glitch, frost, scatter, dew, weave, tide, tunnel, phosphor, popcorn,
  morph: { grain: 4, custom: true },
  shatter,
};
