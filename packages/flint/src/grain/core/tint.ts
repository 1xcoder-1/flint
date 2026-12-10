import { canvas2d } from './stage';
import type { Tint } from './types';

/** Tint layers for the tinted variants. Moved verbatim from the original engine.ts. */

function dominant(canvas: HTMLCanvasElement) {
  const w = 48, h = Math.max(1, Math.round((48 * canvas.height) / canvas.width));
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const x = canvas2d(c, { willReadFrequently: true });
  x.drawImage(canvas, 0, 0, w, h);
  const px = x.getImageData(0, 0, w, h).data;
  const count = new Float32Array(512), sum = new Float32Array(1536);
  for (let i = 0; i < px.length; i += 4) {
    if (px[i + 3] < 128) continue;
    const r = px[i], g = px[i + 1], b = px[i + 2];
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
    const wt = 0.15 + (mx ? (mx - mn) / mx : 0);
    const q = ((r >> 5) << 6) | ((g >> 5) << 3) | (b >> 5);
    count[q] += wt; sum[q * 3] += r * wt; sum[q * 3 + 1] += g * wt; sum[q * 3 + 2] += b * wt;
  }
  let best = 0;
  for (let q = 1; q < 512; q++) if (count[q] > count[best]) best = q;
  const n = count[best] || 1;
  return [sum[best * 3] / n, sum[best * 3 + 1] / n, sum[best * 3 + 2] / n];
}

export function tintLayer(source: HTMLCanvasElement, tint: Tint) {
  const c = document.createElement('canvas');
  c.width = source.width; c.height = source.height;
  const t = canvas2d(c);
  t.drawImage(source, 0, 0);
  if (tint === 'paper') {
    t.globalCompositeOperation = 'source-atop';
    t.fillStyle = 'rgb(236, 238, 243)';
    t.fillRect(0, 0, c.width, c.height);
    return c;
  }
  if (tint === 'dominant') {
    const lift = (v: number) => Math.round(v + (255 - v) * 0.3);
    const [r, g, b] = dominant(source);
    t.globalCompositeOperation = 'source-atop';
    t.fillStyle = `rgb(${lift(r)}, ${lift(g)}, ${lift(b)})`;
  } else {
    // modulate: source x color, alpha restored afterwards
    t.globalCompositeOperation = 'multiply';
    t.fillStyle = `rgb(${tint.map((v) => Math.round(v * 255)).join(',')})`;
    t.fillRect(0, 0, c.width, c.height);
    t.globalCompositeOperation = 'destination-in';
    t.drawImage(source, 0, 0);
    return c;
  }
  t.fillRect(0, 0, c.width, c.height);
  return c;
}
