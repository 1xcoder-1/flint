import { describe, expect, it } from "vitest";
import { VARIANTS } from "../src/grain/variants";
import { buildParams } from "../src/grain/core/params";
import { BASE, DEFAULT_END } from "../src/grain/core/constants";
import type { Grain, GrainVariant, Out, Params, PlayOptions } from "../src/grain/core/types";

const ENTRANCES = ["gather", "rain", "print", "sparkle", "sink", "unfold", "bloom", "dew", "weave", "tide"];
// Presets that run either way: their `in` branch is a real entrance, so it must land on the view.
const BOTHWAYS = ["iris", "ripple", "stream"];
// Small enough that the neutrality sweep can walk every grain of every preset.
const shot = { source: null as never, x: 20.3, y: 40.7, w: 120, h: 80, target: { x: 0, y: 0, width: 12, height: 12 } } as PlayOptions;

/** The presets that go through play(): the two custom ones build their own bursts. */
const playedIds = Object.keys(VARIANTS).filter((id) => !(VARIANTS[id] as GrainVariant).custom);

/** Mirrors the grain loop in play() so a variant sees the arrays and params it gets in the browser. */
function burstFor(id: string, direction: "in" | "out", n0: number, opts: PlayOptions = shot) {
  const v = VARIANTS[id] as GrainVariant;
  const grain = v.grain;
  const P = buildParams({ ...opts, direction, n: [n0] }, grain, 1500);
  const stride = BASE + (v.extra ?? 0);
  const count = P.cols * P.rows;
  const d = new Float32Array(count * stride);
  let rest = 0;
  for (let row = 0; row < P.rows; row++) {
    for (let col = 0; col < P.cols; col++) {
      const i = row * P.cols + col, k = i * stride;
      const g: Grain = {
        i, col, row,
        lx: (col + 0.5) * grain, ly: (row + 0.5) * grain,
        r1: 0.37, r2: 0.81, r3: 0.19, r4: 0.63,
      };
      const tm = v.timing(g, P);
      d[k] = g.lx; d[k + 1] = g.ly; d[k + 2] = g.r1; d[k + 3] = g.r2; d[k + 4] = g.r3; d[k + 5] = g.r4;
      d[k + 6] = tm.delay; d[k + 7] = tm.life;
      if (tm.delay + tm.life > rest) rest = tm.delay + tm.life;
    }
  }
  v.prepare?.(d, stride, count, P);
  const natural = v.natural ?? "out";
  return { v, P, d, stride, count, rest, end: v.end ?? DEFAULT_END, rev: natural !== "both" && natural !== direction };
}

/** What the runner writes before it calls step(). */
function freshOut(P: Params, d: Float32Array, k: number, t: number): Out {
  return {
    cx: P.x + d[k], cy: P.y + d[k + 1], s: 1, rot: 0, a: 1 - t * t * (3 - 2 * t),
    k: 0, shade: 1, dark: 0, paper: 0,
  };
}

/** A grain sitting on its own patch of the view, with no tint, shadow or paper over it. */
function atHome(o: Out, P: Params, d: Float32Array, k: number) {
  const off = Math.max(Math.abs(o.cx - (P.x + d[k])), Math.abs(o.cy - (P.y + d[k + 1])));
  if (off >= 0.01) return `off by ${off.toFixed(2)}px`;
  if (Math.abs(o.s - 1) >= 0.01) return `scale ${o.s.toFixed(3)}`;
  if (Math.abs(o.rot) >= 0.01) return `rot ${o.rot.toFixed(3)}`;
  if (o.a <= 0.99) return `alpha ${o.a.toFixed(3)}`;
  if (o.k >= 0.01) return `tint ${o.k.toFixed(3)}`;
  if (o.dark >= 0.01) return `shade ${o.dark.toFixed(3)}`;
  if (o.paper >= 0.01) return `paper ${o.paper.toFixed(3)}`;
  return null;
}

/** How the grains break the view at one end of the burst, so a failure names the field. */
function breakers(id: string, direction: "in" | "out", t: number) {
  const { v, P, d, stride, count } = burstFor(id, direction, 1);
  const bad: string[] = [];
  for (let i = 0; i < count; i++) {
    const k = i * stride;
    const o = freshOut(P, d, k, t);
    v.step(o, t, d, k, P, 0, 0);
    const why = atHome(o, P, d, k);
    if (why) bad.push(why);
  }
  return { bad, count };
}

/**
 * An entrance only hands the view over smoothly if the last grain lands while the burst is still
 * drawing: `useFlint` brings the real node back at that moment, underneath the settled mosaic.
 */
describe("entrance handover", () => {
  it.each([...ENTRANCES, ...BOTHWAYS])("%s has every grain home before the burst ends", (id) => {
    const b = burstFor(id, "in", 1);
    expect(b.rest, id).toBeLessThanOrEqual(b.end);
    // Frames of overlap, not a tie: a burst that lands on its final frame blinks on the swap.
    expect(b.end - b.rest, id).toBeGreaterThan(b.end * 0.04);
  });
});

describe("peel origins", () => {
  it.each([
    ["left", 5, 40, "x", 1],
    ["right", 95, 40, "x", -1],
    ["top", 50, 5, "y", 1],
    ["bottom", 50, 75, "y", -1],
  ] as const)("opens inward from the %s edge", (origin, x, y, axis, sign) => {
    const v = VARIANTS.peel as GrainVariant;
    const P = buildParams({ ...shot, origin }, v.grain, 1500);
    const d = new Float32Array(BASE + (v.extra ?? 0));
    d[0] = x;
    d[1] = y;
    const o = freshOut(P, d, 0, 0.25);

    v.step(o, 0.25, d, 0, P, 0, 0);

    expect((axis === "x" ? o.cx - x : o.cy - y) * sign).toBeGreaterThan(0);
  });
});

describe("burst ends", () => {
  it("every preset shows the whole view at exactly one end of its timeline", () => {
    const failures: Record<string, string> = {};
    for (const id of playedIds) {
      for (const direction of ["in", "out"] as const) {
        const { rev } = burstFor(id, direction, 1);
        // Time runs backwards through the variant's own curve when the direction fights its nature,
        // so the whole end of the burst is whichever one the run arrives at: t=1 for a straight
        // entrance or a reversed exit, t=0 for the other way round.
        const shown = rev !== (direction === "in") ? 1 : 0;
        const { bad, count } = breakers(id, direction, shown);
        if (bad.length) {
          const kinds = [...new Set(bad)].slice(0, 4).join(", ");
          failures[`${id} ${direction} at t=${shown}`] = `${bad.length}/${count} grains: ${kinds}`;
        }
        const other = breakers(id, direction, shown === 1 ? 0 : 1);
        if (other.bad.length !== other.count) failures[`${id} ${direction} other end`] = "the burst never leaves the view";
      }
    }
    expect(failures).toEqual({});
  });

  it("no preset runs past its timeline, whichever way it is played or knobbled", () => {
    const late: Record<string, string> = {};
    for (const id of playedIds) {
      for (const direction of ["in", "out"] as const) {
        for (const n0 of [0, 1, 2]) {
          const b = burstFor(id, direction, n0);
          if (b.rest > b.end) late[`${id} ${direction} n=${n0}`] = `${b.rest.toFixed(3)} > ${b.end}`;
        }
      }
    }
    expect(late).toEqual({});
  });

  it("an exit has nothing left on screen once its last grain is spent", () => {
    // The runner ends a straight burst at `rest`, which is only invisible if every grain is spent by
    // then. A reversed one arrives at the other end of its curve, so it keeps its full timeline.
    const stillDrawn: Record<string, string> = {};
    for (const id of playedIds) {
      const b = burstFor(id, "out", 1);
      if (b.rev) continue;
      let live = 0;
      for (let i = 0; i < b.count; i++) {
        const k = i * b.stride;
        const o = freshOut(b.P, b.d, k, 1);
        b.v.step(o, 1, b.d, k, b.P, 0, 0);
        if (o.a > 0.01 && o.s > 0) live++;
      }
      if (live) stillDrawn[id] = `${live}/${b.count} grains still visible at t=1`;
    }
    expect(stillDrawn).toEqual({});
  });
});
