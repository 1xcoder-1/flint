import { DPR } from './core/constants';
import { ensureStage } from './core/stage';
import { rain } from './variants/rain';
import type { Burst, BurstHandle, Out } from './core/types';

/**
 * The burst loop. Every started burst lives in this module-level set, so the
 * loop state stays a single instance no matter who calls launch().
 */
const bursts = new Set<Burst>();
let running = false;

/** Adds a burst to the loop and wires the handle (scrub, hold, cancel). */
export function launch(b: Burst, handle: BurstHandle) {
  ensureStage();
  let watchdog: ReturnType<typeof setTimeout> | undefined;
  handle.set = (p) => { b.manual = Math.max(0, Math.min(b.end, p)); };
  handle.release = () => {
    if (b.start) return;
    b.start = performance.now() - ((b.manual ?? 0) / b.end) * b.duration;
    b.manual = null;
  };
  handle.cancel = () => {
    clearTimeout(watchdog);
    if (bursts.delete(b) && !bursts.size) { running = false; }
    b.finish();
  };
  bursts.add(b);
  if (!running) { running = true; requestAnimationFrame(frame); }
  // Watchdog: a hidden or occluded tab can starve requestAnimationFrame forever, and a burst
  // that never advances would keep its promise (and the caller's busy state) pending. Settle it
  // on time instead, and release the loop so the next burst can schedule frames again. A gesture
  // hold (scrub or press-and-hold) has no clock yet — `start` only arrives on release — so it
  // keeps waiting instead of being scythed off mid-press.
  watchdog = setTimeout(function tick() {
    if (!bursts.has(b)) return;
    if (b.start == null) { watchdog = setTimeout(tick, b.duration + 500); return; }
    bursts.delete(b);
    b.finish();
    if (bursts.size) return;
    running = false;
    const { overlay, ctx } = ensureStage();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, overlay.width, overlay.height);
  }, b.duration + 500);
}

const o: Out = { cx: 0, cy: 0, s: 1, rot: 0, a: 1, k: 0, shade: 1, dark: 0, paper: 0 };

function frame(now: number) {
  const { overlay, ctx, goo, gctx } = ensureStage();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, overlay.width, overlay.height);
  for (const b of bursts) {
    const raw = b.manual != null ? b.manual : b.start ? ((now - b.start) / b.duration) * b.end : 0;
    if (raw >= b.end) { bursts.delete(b); b.finish(); continue; }
    const p = b.rev ? b.end - raw : raw;
    // An exit has nothing left to draw once its last grain fades. End it on that frame instead of
    // idling out the rest of the timeline, so the view the caller hid comes back when it should.
    if (b.rest != null && b.settle == null && !b.rev && p >= b.rest) { bursts.delete(b); b.finish(); continue; }
    // Every grain is home: hand the view over to the real node while the mosaic still covers it.
    if (b.onRest && p >= (b.settle ?? Infinity)) { const fire = b.onRest; b.onRest = null; fire(); }
    const offX = b.sx0 == null ? 0 : b.sx0 - scrollX, offY = b.sy0 == null ? 0 : b.sy0 - scrollY;
    if ('draw' in b) { b.draw(p, offX, offY); continue; }
    const { P, d, stride, v } = b;
    const g = P.grain, sg = g * DPR, a0 = b.aux.a0, a1 = b.aux.a1;
    const x = v.goo ? gctx : ctx;
    if (v.goo) {
      if (goo.width !== overlay.width) goo.width = overlay.width;
      if (goo.height !== overlay.height) goo.height = overlay.height;
      gctx.setTransform(1, 0, 0, 1, 0, 0);
      gctx.clearRect(0, 0, goo.width, goo.height);
    }
    const dx = (P.x + offX) * DPR, dy = (P.y + offY) * DPR;
    // Shared edges must land on device pixels or merging the draws changes their filtering.
    const batchResting = v === rain && Number.isInteger(sg) && Number.isInteger(dx) && Number.isInteger(dy);
    for (let i = 0; i < b.count; i++) {
      const k = i * stride;
      let t = (p - d[k + 6]) / d[k + 7];
      if (batchResting && t >= 1) {
        const col = i % P.cols, row = Math.floor(i / P.cols);
        const rowEnd = i + P.cols - col;
        const first = i;
        while (i + 1 < rowEnd) {
          const next = (i + 1) * stride;
          if (p - d[next + 6] < d[next + 7]) break;
          i++;
        }
        const sx = col * sg, sy = row * sg, width = (i - first + 1) * sg;
        x.setTransform(1, 0, 0, 1, dx, dy);
        x.globalAlpha = 1;
        x.drawImage(b.source, sx, sy, width, sg, sx, sy, width, sg);
        continue;
      }
      t = t < 0 ? 0 : t > 1 ? 1 : t;
      o.cx = P.x + d[k]; o.cy = P.y + d[k + 1]; o.s = 1; o.rot = 0; o.k = 0; o.shade = 1; o.dark = 0; o.paper = 0;
      o.a = 1 - t * t * (3 - 2 * t);
      v.step(o, t, d, k, P, a0, a1);
      if (o.a <= 0.01 || o.s <= 0) continue;
      const cs = Math.cos(o.rot) * o.s * DPR, sn = Math.sin(o.rot) * o.s * DPR;
      x.setTransform(cs, sn, -sn, cs, (o.cx + offX) * DPR, (o.cy + offY) * DPR);
      x.globalAlpha = o.a > 1 ? 1 : o.a;
      const sx = d[k] * DPR - sg / 2, sy = d[k + 1] * DPR - sg / 2;
      if (o.paper > 0) {
        const pv = Math.round(o.paper * 246);
        x.fillStyle = `rgb(${pv - 5}, ${pv - 3}, ${pv})`;
        x.fillRect(-g / 2, -g / 2, g, g);
        continue;
      }
      x.drawImage(b.source, sx, sy, sg, sg, -g / 2, -g / 2, g, g);
      if (o.dark > 0.005) {
        x.globalAlpha = o.dark;
        x.fillStyle = '#000';
        x.fillRect(-g / 2, -g / 2, g, g);
      }
      if (o.k > 0.01 && b.tinted) {
        x.globalAlpha = (o.a > 1 ? 1 : o.a) * (o.k > 1 ? 1 : o.k);
        x.drawImage(b.tinted, sx, sy, sg, sg, -g / 2, -g / 2, g, g);
        if (o.shade < 1) {
          x.globalAlpha = (1 - o.shade) * 0.9;
          x.fillStyle = '#1a1d24';
          x.fillRect(-g / 2, -g / 2, g, g);
        }
      }
    }
    v.post?.(b, p, offX, offY);
    if (v.goo) {
      // Blur follows the distance from the settled view: an entrance starts as blobs and lands sharp
      // instead of snapping into focus on its last frame, and an exit smears as it flows apart.
      const away = b.settle != null ? 1 - Math.min(1, p / Math.max(0.001, b.settle)) : p / b.end;
      const r = Math.min(1, Math.max(0, (away - 0.2) / 0.5)) * v.goo * DPR;
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalAlpha = 1;
      ctx.filter = r > 0.2 ? `blur(${r.toFixed(2)}px) url(#flint-goo)` : 'none';
      ctx.drawImage(goo, 0, 0);
      ctx.restore();
    }
  }
  ctx.globalAlpha = 1;
  if (bursts.size) requestAnimationFrame(frame);
  else {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, overlay.width, overlay.height);
    running = false;
    if (goo.width) goo.width = goo.height = 0;
  }
}
