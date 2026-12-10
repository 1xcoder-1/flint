import { reducedMotion } from './kit';
import { BASE, DEFAULT_END, DPR, MAX_GRAINS } from './core/constants';
import { buildParams, originField } from './core/params';
import { tintLayer } from './core/tint';
import { launch } from './runner';
import { VARIANTS } from './variants';
import type { BurstHandle, Grain, Params, PlayOptions } from './core/types';

/* ---------- cascade delay field ---------- */

function cascadeField(P: Params, rows: number[] | undefined, end: number) {
  const bounds = (rows ?? []).filter(Number.isFinite).sort((a, b) => a - b);
  const indexOf = (y: number) => { let lo = 0, hi = bounds.length; while (lo < hi) { const m = (lo + hi) >> 1; if (bounds[m] <= y) lo = m + 1; else hi = m; } return lo; };
  const first = indexOf(0), span = Math.max(0, indexOf(Math.max(0, P.h - 0.5)) - first);
  return (g: Grain, life: number) => {
    const B = Math.max(0, end - life - 0.005);
    const fx = Math.min(1, Math.max(0, g.lx / P.w));
    if (bounds.length) {
      const total = span * 0.06 + 0.3 + 0.08, k = total > B ? B / total : 1;
      const idx = Math.min(span, Math.max(0, indexOf(g.ly) - first));
      return (idx * 0.06 + fx * 0.3 + g.r1 * 0.08) * k;
    }
    const total = 0.78, k = total > B ? B / total : 1;
    return ((g.ly / P.h) * 0.45 + fx * 0.25 + g.r1 * 0.08) * k;
  };
}

/**
 * Starts a burst from a snapshot on screen. Returns a handle: done resolves when the grains are
 * gone, aux feeds gesture driven variants (charge, peel), set(p) scrubs, release() plays on.
 */
export function play(opts: PlayOptions): BurstHandle {
  const v = VARIANTS[opts.preset ?? 'dust'];
  let resolveDone!: () => void;
  let resolveSettled!: () => void;
  const done = new Promise<void>((r) => (resolveDone = r));
  const settled = new Promise<void>((r) => (resolveSettled = r));
  // Whichever way the burst ends, the view is as finished as it will get.
  const finishAll = () => { resolveSettled(); resolveDone(); };
  const handle: BurstHandle = { done, settled, aux: { a0: 0, a1: 0 }, set() {}, release() {}, cancel() {} };
  // Detached or collapsed elements measure 0 x 0: nothing to draw.
  if (!v || reducedMotion() || !(opts.w > 0 && opts.h > 0)) { finishAll(); return handle; }
  if (v.custom) {
    if (!v.start) { finishAll(); return handle; }
    launch(v.start(opts, finishAll, handle.aux), handle);
    return handle;
  }

  let grain = opts.grain ?? v.grain;
  const min = Math.sqrt((opts.w * opts.h) / MAX_GRAINS);
  if (grain < min) grain = Math.ceil(min * 2) / 2;
  // Grain on the device pixel grid: cells that fall between device pixels are resampled, so the
  // mosaic the burst leaves behind is a soft copy of the node it replaces.
  grain = Math.round(grain * DPR) / DPR;
  const P0 = buildParams(opts, grain, 1000);
  const duration = opts.duration ?? (v.duration ? v.duration(P0) : 1500);
  const P = buildParams(opts, grain, duration);
  const end = v.end ?? DEFAULT_END;
  const natural = v.natural ?? 'out';
  const dirName = opts.direction ?? (natural === 'in' ? 'in' : 'out');
  const rev = natural !== 'both' && natural !== dirName;
  const stride = BASE + (v.extra ?? 0);
  const count = P.cols * P.rows;
  const d = new Float32Array(count * stride);
  const origin = !v.ownsOrigin ? opts.origin : undefined;
  const cascade = opts.field === 'cascade' ? cascadeField(P, opts.rows, end) : null;
  const spread = v.spread ?? 0.55, jitter = v.jitter ?? 0.08;
  let restTime = 0;
  for (let r = 0; r < P.rows; r++)
    for (let c = 0; c < P.cols; c++) {
      const i = r * P.cols + c, k = i * stride;
      const g = { i, col: c, row: r, lx: (c + 0.5) * grain, ly: (r + 0.5) * grain, r1: Math.random(), r2: Math.random(), r3: Math.random(), r4: Math.random() };
      const tm = v.timing(g, P);
      d[k] = g.lx; d[k + 1] = g.ly; d[k + 2] = g.r1; d[k + 3] = g.r2; d[k + 4] = g.r3; d[k + 5] = g.r4;
      d[k + 6] = cascade ? cascade(g, tm.life) : origin ? originField(origin, g.lx, g.ly, P) * spread + g.r1 * jitter : tm.delay;
      d[k + 7] = tm.life;
      if (d[k + 6] + d[k + 7] > restTime) restTime = d[k + 6] + d[k + 7];
    }
  v.prepare?.(d, stride, count, P);

  // A burst that runs towards its resting state hands the view over early: the last grain lands at
  // `restTime`, and revealing the real node then covers the mosaic without a blink. That is any
  // entrance, including the `both` presets (iris, ripple, stream) played inwards. An exit never
  // settles, so its `settled` arrives with `done` — which the runner moves up to `rest`, the frame
  // its last grain fades, instead of letting the caller's view stay hidden through an empty tail.
  const settles = dirName === 'in' && !rev;
  // A reversed exit runs backwards from the end where every grain has faded, so its first frames have
  // nothing to show. Start the clock where the first grain appears instead of idling through that.
  const lead = rev && natural !== 'in' ? ((end - restTime) / end) * duration : 0;
  launch({
    v, P, d, stride, count, end, rev, duration,
    source: opts.source, tinted: v.tint ? tintLayer(opts.source, v.tint) : null,
    sx0: opts.fixed ? null : scrollX, sy0: opts.fixed ? null : scrollY,
    start: opts.hold ? null : performance.now() - lead,
    aux: handle.aux, finish: finishAll, manual: null,
    settle: settles ? restTime : undefined, onRest: settles ? resolveSettled : null,
    rest: restTime,
  }, handle);
  return handle;
}
