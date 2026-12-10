import { DPR } from '../core/constants';
import { ss } from '../core/easing';
import { ensureStage } from '../core/stage';
import type { GrainVariant, Params } from '../core/types';

/** Peel geometry at time t: anchor A, pulled point F (local coords), lift amount. */
function peelGeom(P: Params, t: number, a0: number, a1: number) {
  const L = Math.sqrt(P.w * P.w + P.h * P.h);
  if (P.n0 === 1) return { ax: P.n1, ay: P.n2, fx: a0, fy: a1, L, hand: true };
  // Keep the established bottom-right corner when no origin was supplied; otherwise peel in from
  // the selected edge's center, toward the opposite side, just like the other origin-based presets.
  const centered = P.ox === P.w / 2 && P.oy === P.h / 2;
  const ax = centered ? P.w : P.ox, ay = centered ? P.h : P.oy;
  let dx = P.w / 2 - ax, dy = P.h / 2 - ay;
  const len = Math.hypot(dx, dy) || 1;
  dx /= len;
  dy /= len;
  const q = t < 0.72 ? t / 0.72 : 1, f = ss(q) * L * 1.04;
  return { ax, ay, fx: ax + dx * 2 * f, fy: ay + dy * 2 * f, L, hand: false };
}

/**
 * The fly-off, shared by the grains and the flap so the two cannot drift. `n` is the unit vector from
 * the anchor towards the pulled point: the sticker leaves the way the fold travelled, plus a lift.
 * An auto peel has to open before it can fly, so it waits for its own corner fold; a hand peel is
 * already open under the finger, so it starts the moment the press is let go.
 */
function peelFly(nx: number, ny: number, t: number, hand: boolean) {
  const from = hand ? 0.04 : 0.62;
  if (t <= from) return null;
  const v = (t - from) / (1 - from), e = v * v;
  return { tx: nx * 160 * e, ty: ny * 160 * e - 40 * e, rot: (nx < 0 ? -0.6 : 0.6) * e, sc: 1 - ss(v) };
}

export const peel: GrainVariant = {
  grain: 3, end: 1.2, ownsOrigin: true, tint: 'paper', // back of the sticker
  duration: () => 1900,
  timing: () => ({ delay: 0, life: 1.2 }),
  step(o, t, d, k, P, a0, a1) {
    // Anchor A pulled to F; the fold is the bisector of AF.
    const { ax, ay, fx, fy, hand } = peelGeom(P, t, a0, a1);
    o.a = 1;
    let nx = fx - ax, ny = fy - ay;
    const len = Math.sqrt(nx * nx + ny * ny);
    if (len > 0.5) {
      nx /= len; ny /= len;
      const lx = d[k], ly = d[k + 1];
      const sd = (lx - (ax + fx) / 2) * nx + (ly - (ay + fy) / 2) * ny;
      if (sd < 0) {
        // The flap is drawn in one piece by post() below (smooth paper, exact shape).
        o.cx -= 2 * sd * nx;
        o.cy -= 2 * sd * ny;
        o.s = 0;
      } else {
        const mx = lx - 2 * sd * nx, my = ly - 2 * sd * ny;
        if (mx >= 0 && mx <= P.w && my >= 0 && my <= P.h) o.s = 0; // under the flap
        else if (sd < 26) { const q = 1 - sd / 26; o.dark = 0.32 * q * q; } // shadow cast by the flap
      }
    } else if (hand) {
      // Folded nothing yet (the finger has not moved): a released peel still has to leave.
      nx = 0; ny = -1;
    }
    const fly = peelFly(nx, ny, t, hand);
    if (!fly) return;
    o.cx += fly.tx;
    o.cy += fly.ty;
    o.rot = fly.rot;
    o.s *= fly.sc;
    o.dark *= fly.sc; // the crease shadow belongs to the flap, not to the frame it left on
  },
  /**
   * Draws the peeled flap in one piece: the view mirrored across the fold, clipped to the
   * peeled half plane, then covered with a paper gradient (crease, curl highlight, matte).
   * The view's own alpha shapes it, so rounded corners stay rounded.
   */
  post(b, p, offX, offY) {
    const { overlay, ctx, flap, fctx } = ensureStage();
    const { P } = b;
    const t = Math.min(1, Math.max(0, p / b.end));
    const G = peelGeom(P, t, b.aux.a0, b.aux.a1);
    let nx = G.fx - G.ax, ny = G.fy - G.ay;
    const len = Math.sqrt(nx * nx + ny * ny);
    if (len < 0.5) return;
    nx /= len; ny /= len;
    const mx = (G.ax + G.fx) / 2, my = (G.ay + G.fy) / 2;
    const c0 = mx * nx + my * ny; // fold line: x . n = c0
    // Lift (auto mode) or the release fly-off (hand mode), around the flap centre.
    const fly = peelFly(nx, ny, t, G.hand);
    const tx = fly?.tx ?? 0, ty = fly?.ty ?? 0, rot = fly?.rot ?? 0, sc = fly?.sc ?? 1;
    if (sc <= 0.01) return;
    if (flap.width !== overlay.width || flap.height !== overlay.height) { flap.width = overlay.width; flap.height = overlay.height; }
    fctx.setTransform(1, 0, 0, 1, 0, 0);
    fctx.clearRect(0, 0, flap.width, flap.height);
    // world = DPR * T(P.x + off) * [lift about the reflected fold midpoint] * Reflect
    fctx.translate((P.x + offX) * DPR, (P.y + offY) * DPR);
    fctx.scale(DPR, DPR);
    fctx.translate(mx + tx, my + ty);
    fctx.rotate(rot);
    fctx.scale(sc, sc);
    fctx.translate(-mx, -my);
    fctx.transform(1 - 2 * nx * nx, -2 * nx * ny, -2 * nx * ny, 1 - 2 * ny * ny, 2 * c0 * nx, 2 * c0 * ny);
    // Peeled half plane of the view, in local (pre reflection) coords.
    const big = 4 * G.L + P.w + P.h;
    const ux = -ny, uy = nx; // along the fold
    fctx.beginPath();
    fctx.moveTo(mx + ux * big, my + uy * big);
    fctx.lineTo(mx - ux * big, my - uy * big);
    fctx.lineTo(mx - ux * big - nx * big, my - uy * big - ny * big);
    fctx.lineTo(mx + ux * big - nx * big, my + uy * big - ny * big);
    fctx.closePath();
    // Mirror the view, then keep only the flap side with an exact mask (a clip leaked hairlines).
    fctx.drawImage(b.source, 0, 0, P.w, P.h);
    fctx.globalCompositeOperation = 'destination-in';
    fctx.fillStyle = '#000';
    fctx.fill();
    // Paper over the view's shape: gradient from the fold into the flap.
    fctx.globalCompositeOperation = 'source-atop';
    const gr = fctx.createLinearGradient(mx, my, mx - nx * G.L, my - ny * G.L);
    const stop = (px: number, shade: number) => {
      const v = Math.round(shade * 246);
      gr.addColorStop(Math.min(1, px / G.L), `rgb(${v - 5}, ${v - 3}, ${v})`);
    };
    stop(0, 0.8); stop(6, 0.97); stop(40, 0.88); stop(G.L, 0.86);
    fctx.fillStyle = gr;
    fctx.fillRect(-big, -big, big * 2 + P.w, big * 2 + P.h);
    fctx.globalCompositeOperation = 'source-over';
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalAlpha = 1;
    ctx.drawImage(flap, 0, 0);
    ctx.restore();
  },
};
