/* ---------- head glyph (mirrors web/icons.js) ---------- */

type GlyphPoint = { x: number; y: number; o: number; sq?: boolean; rot?: boolean; warm?: boolean };
const N = 5;

const FX: Record<string, (c: number, r: number) => GlyphPoint> = {
  dust: (c, r) => ({ x: c + (c / N) ** 2 * 2.2, y: r - (c / N) ** 2 * 1.2, o: 1 - c / 6 }),
  sand: (c, r) => ({ x: c + (N / 2 - c) * (r / N), y: r * 1.15 + Math.abs(c - N / 2) * 0.15, o: 1 - (r / N) * 0.4 }),
  ember: (c, r) => ({ x: c, y: (N - r) * 0.9 + (c / N) ** 2 * 2, o: 0.15 + (N - r) / 9, warm: N - r > 4 }),
  pixel: (c, r) => ({ x: c, y: r, o: (c * 7 + r * 3) % 5 > 1 ? 1 : 0.2, sq: true }),
  vortex: (c, r) => {
    const dx = c - 2, dy = r - 2, d = Math.hypot(dx, dy), a = Math.atan2(dy, dx) + d * 0.5;
    return { x: 2 + Math.cos(a) * d * 0.85, y: 2 + Math.sin(a) * d * 0.85, o: 1 - d / 4 };
  },
  shatter: (c, r) => ({ x: c + Math.sign(c - 2) * 0.6, y: r + Math.sign(r - 2) * 0.6, o: 1, sq: true, rot: true }),
  stream: (c, r) => ({ x: c * 0.6 + (c / N) * 2.2, y: r * (1 - c / 6) + (c / N) * 3, o: 1 - c / 8 }),
  gather: (c, r) => ({ x: 2 + (c - 2) * 1.35, y: 2 + (r - 2) * 1.35, o: 1 - Math.hypot(c - 2, r - 2) / 4 }),
  rain: (c, r) => ({ x: c, y: r - (c % 2) * 0.8, o: r > 2 ? 1 : 0.35 }),
  print: (c, r) => ({ x: c, y: r, o: r < 3 || (r === 3 && c < 3) ? 1 : 0.12 }),
  snap: (c, r) => {
    const dx = c - 2, dy = r - 2;
    return { x: 2 + dx * 1.3, y: 2 + dy * 1.3, o: dx || dy ? 1 - Math.hypot(dx, dy) / 4.5 : 0 };
  },
  fling: (c, r) => ({ x: c + (r / N) * 1.4 + (c / N) ** 2 * 1.5, y: r - (c / N) ** 2 * 1.5, o: 1 - c / 7 }),
  charge: (c, r) => ({ x: c, y: r, o: 1, warm: Math.hypot(c - 2, r - 2) < 1.6 }),
  peel: (c, r) => (c + r > 5 ? { x: 9 - r, y: 9 - c, o: 0.35 } : { x: c, y: r, o: 1 }),
  melt: (c, r) => ({ x: c, y: r + (c % 2 ? r * 0.35 : r * 0.12), o: 1 - r / 9 }),
  puff: (c, r) => { const dx = c - 2, dy = r - 2, d = Math.hypot(dx, dy), g = 1 + d * 0.3; return { x: 2 + dx * g, y: 2 + dy * g, o: 1 - d / 4.2 }; },
  shred: (c, r) => ({ x: c, y: r + (c % 2) * 0.7, o: 1 - (c / 6) * 0.45, sq: true }),
  crush: (c, r) => ({ x: 2 + (c - 2) * 1.25, y: 3.3 + (r - 2) * 0.45, o: 1 - r / 8 }),
  sparkle: (c, r) => { const k = (c * 5 + r * 3) % 4; return { x: c + (k - 1.5) * 0.22, y: r + (k % 2) * 0.2, o: k === 0 ? 1 : k === 1 ? 0.75 : 0.3 }; },
  sink: (c, r) => ({ x: c, y: r + (1 - r / 4) * 1.2, o: 1 - r / 8 }),
  zap: (c, r) => ({ x: c + (r % 2 ? 0.75 : -0.45), y: r - c * 0.16, o: (c + r) % 3 === 0 ? 1 : 0.5, sq: true }),
  ripple: (c, r) => {
    const dx = c - 2, dy = r - 2, d = Math.hypot(dx, dy), ring = Math.abs(Math.sin(d * 1.15 - 0.5));
    return { x: 2 + dx * (1 + d * 0.22), y: 2 + dy * (1 + d * 0.22), o: 0.2 + 0.8 * ring };
  },
  morph: (c, r) => ({ x: c, y: r, o: c < 2 ? 1 : c === 2 ? 0.5 : Math.hypot(c - 3.5, r - 2) < 1.8 ? 1 : 0.1 }),
  crumble: (c, r) => ({ x: c + (r - 2) * 0.28, y: r + (2 - c) * 0.5, o: 1 - r / 7, sq: true, rot: true }),
  sweep: (c, r) => ({ x: c + (c / N) ** 1.6 * 2.4, y: r - Math.sin((c / N) * Math.PI) * 1.4, o: 1 - c / 7 }),
  evaporate: (c, r) => ({ x: c + (r - 2) * 0.3, y: r - (1 - r / 4) * 1.2, o: 1 - r / 8 }),
  unfold: (c, r) => ({ x: c, y: 2.6 + (r / 4) * 1.5, o: 1, sq: true }),
  bloom: (c, r) => {
    const dx = c - 2, dy = r - 2, d = Math.hypot(dx, dy);
    return { x: 2 + dx * 1.42, y: 2 + dy * 1.42, o: 1 - d / 5 };
  },
  iris: (c, r) => {
    const dx = c - 2, dy = r - 2, d = Math.hypot(dx, dy), ang = Math.atan2(dy, dx);
    return { x: 2 + Math.cos(ang) * d * 0.95, y: 2 + Math.sin(ang) * d * 0.95, o: 0.25 + 0.75 * Math.abs(Math.sin(d * 1.2)) };
  },
  blinds: (c, r) => ({ x: c, y: r, o: r % 2 === 0 ? 1 : 0.3, sq: true }),
  confetti: (c, r) => ({
    x: c + ((c * 7 + r) % 3) * 0.26 - 0.26, y: r + ((r * 5 + c) % 3) * 0.26 - 0.26,
    o: (c * 3 + r * 5) % 4 === 0 ? 0.25 : 1, sq: true, rot: true, warm: (c + r) % 3 === 0,
  }),
  fizz: (c, r) => ({ x: c + Math.sin(c * 1.7) * 0.3, y: r - (1 - r / 4) * 1.1, o: (c + r) % 3 ? 1 : 0.4 }),
  ash: (c, r) => ({ x: c - (1 - c / N) ** 2 * 1.8, y: r + (1 - c / N) * 1.4 + (r / N) * 0.6, o: 1 - c / 8 }),
  glitch: (c, r) => ({
    x: c + (((c * 13 + r * 7) % 5) - 2) * 0.5, y: r,
    o: (c * 3 + r) % 6 === 0 ? 0.3 : 1, sq: true,
  }),
  frost: (c, r) => {
    const edge = Math.min(c, r, N - 1 - c, N - 1 - r) / 2;
    return { x: c, y: r, o: edge <= 0 ? 1 : edge <= 1 ? 0.7 : 0.3 };
  },
  scatter: (c, r) => {
    const dx = c - 2, dy = r - 2, d = Math.hypot(dx, dy) || 1;
    return { x: 2 + (dx / d) * (d * 0.7 + 1), y: 2 + (dy / d) * (d * 0.7 + 1), o: 1 - d / 4.6, sq: true, rot: true };
  },
  dew: (c, r) => ({ x: c, y: r, o: (c * 5 + r * 7) % 4 === 0 ? 1 : (c + r * 3) % 3 === 0 ? 0.6 : 0.25 }),
  weave: (c, r) => ({ x: c + (r % 2 ? -1 : 1) * (c % 2 ? 0.7 : 0.2), y: r, o: r % 2 ? 0.85 : 1, sq: true }),
  tide: (c, r) => ({ x: c + (1 - c / N) * 2.2, y: r - Math.sin((c / N) * Math.PI) * (1 - r / N) * 1.4, o: 1 - c / 9 }),
  tunnel: (c, r) => {
    const dx = c - 2, dy = r - 2, d = Math.hypot(dx, dy);
    return { x: 2 + dx * 0.45, y: 2 + dy * 0.45, o: 1 - d / 4.4 };
  },
  phosphor: (c, r) => ({ x: c, y: 2, o: r === 2 ? 1 : 0.15, sq: r === 2, warm: r === 2 }),
  popcorn: (c, r) => ({
    x: c + Math.sin((c + 1) * 2.1) * 0.8, y: r - (1 - r / N) * 1.6 * ((c * 7 + r) % 3 === 0 ? 1 : 0.35),
    o: (c * 3 + r * 5) % 5 === 0 ? 0.3 : 1, sq: true, rot: true,
  }),
};

type GlyphCell =
  | { kind: "rect"; x: number; y: number; o: number; rot?: number; warm: boolean }
  | { kind: "dot"; cx: number; cy: number; o: number; warm: boolean };

/** The 5x5 generative grain grid for a variant, as data the component renders. */
export function glyphCells(id: string): GlyphCell[] {
  const fx = FX[id];
  if (!fx) return [];
  const out: GlyphCell[] = [];
  // Node and V8 disagree on the last bits of Math.hypot / Math.sin, so the server HTML and the
  // client render differed by 1e-16 and React reported a hydration mismatch. Round the geometry
  // once here: two decimals on an 18 unit viewBox is well below a device pixel.
  const rnd = (n: number) => Math.round(n * 100) / 100;
  for (let r = 0; r < N; r++) {
    for (let c = 0; c < N; c++) {
      const p = fx(c, r);
      if (p.o <= 0.05) continue;
      const x = rnd(2 + p.x * 3), y = rnd(2 + p.y * 3), o = rnd(Math.max(0.15, p.o));
      const warm = !!p.warm;
      out.push(p.sq
        ? { kind: "rect", x: rnd(x - 1.1), y: rnd(y - 1.1), o, rot: p.rot ? (c - r) * 9 : undefined, warm }
        : { kind: "dot", cx: x, cy: y, o, warm });
    }
  }
  return out;
}
