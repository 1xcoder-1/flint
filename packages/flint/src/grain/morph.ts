import { DPR, MAX_GRAINS } from './core/constants';
import { ss } from './core/easing';
import { canvas2d, ensureStage } from './core/stage';
import { reducedMotion } from './kit';
import { launch } from './runner';
import type { Aux, DrawBurst, Snapshot } from './core/types';

/* ---------- morph ---------- */

const MORPH_END = 1.1, MORPH_LIFE = 0.6, MS = 10;

function cellLuminance(src: HTMLCanvasElement, cols: number, rows: number) {
  const c = document.createElement('canvas');
  c.width = cols; c.height = rows;
  const x = canvas2d(c, { willReadFrequently: true });
  x.drawImage(src, 0, 0, cols, rows);
  const px = x.getImageData(0, 0, cols, rows).data;
  const out = new Float32Array(cols * rows);
  for (let i = 0; i < cols * rows; i++) {
    const j = i * 4;
    out[i] = ((0.2126 * px[j] + 0.7152 * px[j + 1] + 0.0722 * px[j + 2]) / 255) * (px[j + 3] / 255);
  }
  return out;
}
const sortedCells = (lum: Float32Array) => Array.from(lum.keys()).sort((a, b) => lum[a] - lum[b]);

type MorphOptions = { grain?: number; duration?: number; reverse?: boolean };

/**
 * Morphs view A into view B: grains are paired by brightness rank and fly along a curve,
 * A fading out while B fades in. reverse plays B back into A.
 */
export function morph(a: Snapshot, b: Snapshot, { grain = 4, duration = 1100, reverse = false }: MorphOptions = {}): { done: Promise<void>; aux: Aux } {
  let resolveDone!: () => void;
  const done = new Promise<void>((r) => (resolveDone = r));
  const aux = { a0: 0, a1: 0 };
  if (reducedMotion() || !(a.w > 0 && a.h > 0 && b.w > 0 && b.h > 0)) { resolveDone(); return { done, aux }; }
  const { ctx } = ensureStage();
  // Same ceiling and device-pixel grid as play(): morph pairs two views, so it takes the larger
  // area, and a grid that falls between device pixels makes the settled view resample.
  const ceil = Math.sqrt(Math.max(a.w * a.h, b.w * b.h) / MAX_GRAINS);
  let g = grain < ceil ? Math.ceil(ceil * 2) / 2 : grain;
  g = Math.round(g * DPR) / DPR;
  const colsA = Math.ceil(a.w / g), rowsA = Math.ceil(a.h / g), colsB = Math.ceil(b.w / g), rowsB = Math.ceil(b.h / g);
  const nA = colsA * rowsA, nB = colsB * rowsB, N = Math.max(nA, nB);
  const ordA = sortedCells(cellLuminance(a.source, colsA, rowsA));
  const ordB = sortedCells(cellLuminance(b.source, colsB, rowsB));
  const d = new Float32Array(N * MS);
  const ia_ = new Int32Array(N), ib_ = new Int32Array(N);
  let lastA = -1, lastB = -1;
  for (let k = 0; k < N; k++) {
    const ra = Math.floor((k * nA) / N), rb = Math.floor((k * nB) / N);
    const ia = ordA[ra], ib = ordB[rb];
    ia_[k] = ia; ib_[k] = ib;
    const ax = a.x + ((ia % colsA) + 0.5) * g, ay = a.y + (Math.floor(ia / colsA) + 0.5) * g;
    const bx = b.x + ((ib % colsB) + 0.5) * g, by = b.y + (Math.floor(ib / colsB) + 0.5) * g;
    const dx = bx - ax, dy = by - ay, len = Math.hypot(dx, dy);
    let px, py;
    if (len > 1e-3) { px = -dy / len; py = dx / len; } else { const an = Math.random() * Math.PI * 2; px = Math.cos(an); py = Math.sin(an); }
    const off = (Math.random() - 0.5) * Math.min(48, 10 + len * 0.3); // gentle arcs
    const j = k * MS;
    d[j] = ax; d[j + 1] = ay; d[j + 2] = bx; d[j + 3] = by;
    d[j + 4] = (ax + bx) / 2 + px * off; d[j + 5] = (ay + by) / 2 + py * off;
    d[j + 6] = ((ia % colsA) / Math.max(1, colsA - 1)) * 0.3 + Math.random() * 0.08; d[j + 7] = MORPH_LIFE; // left to right sweep
    d[j + 8] = ra !== lastA ? 1 : 0; d[j + 9] = rb !== lastB ? 1 : 0;
    lastA = ra; lastB = rb;
  }
  const sg = g * DPR;
  const burst: DrawBurst = {
    end: MORPH_END, rev: reverse, duration, start: performance.now(), sx0: scrollX, sy0: scrollY,
    aux, manual: null, finish: resolveDone,
    draw(p, offX, offY) {
      for (let k = 0; k < N; k++) {
        const j = k * MS;
        let t = (p - d[j + 6]) / d[j + 7];
        t = t < 0 ? 0 : t > 1 ? 1 : t;
        const u = ss(t), v = 1 - u;
        const cx = v * v * d[j] + 2 * v * u * d[j + 4] + u * u * d[j + 2] + offX;
        const cy = v * v * d[j + 1] + 2 * v * u * d[j + 5] + u * u * d[j + 3] + offY;
        const s = t === 0 || t === 1 ? 1 : 1 + 0.18 * Math.sin(Math.PI * t);
        const cross = ss(Math.min(1, Math.max(0, (t - 0.3) / 0.4)));
        const hw = (g * s) / 2;
        const alA = d[j + 8] * (1 - cross), alB = d[j + 9] * cross;
        ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
        if (alA > 0.01) {
          ctx.globalAlpha = alA;
          const ia = ia_[k];
          ctx.drawImage(a.source, (ia % colsA) * sg, Math.floor(ia / colsA) * sg, sg, sg, cx - hw, cy - hw, g * s, g * s);
        }
        if (alB > 0.01) {
          ctx.globalAlpha = alB;
          const ib = ib_[k];
          ctx.drawImage(b.source, (ib % colsB) * sg, Math.floor(ib / colsB) * sg, sg, sg, cx - hw, cy - hw, g * s, g * s);
        }
      }
    },
  };
  // Morph has no early handover: the swap to the live view is the end of the burst.
  const handle = { done, settled: done, aux, set() {}, release() {}, cancel() {} };
  launch(burst, handle);
  return handle;
}
