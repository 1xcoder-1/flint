"use client";
import {
  useCallback, useEffect, useRef, useState,
  type CSSProperties, type PointerEvent as ReactPointerEvent, type ReactNode,
} from "react";
import {
  morph as runMorph, play, type BurstHandle,
} from "../grain/engine";
import { capture, reducedMotion } from "../grain/kit";
import type { FlintOptions } from "./types";
import { flintTarget } from "./use-grain";

/**
 * Entrance counterpart of `useFlint`: mounts its child in with a preset. The child is kept out of
 * sight while the grains fly, so the view assembles itself rather than sitting there underneath.
 */
export interface FlintInProps extends FlintOptions {
  children: ReactNode;
  /** Flip from false to true to play later. Defaults to playing on mount. */
  play?: boolean;
  className?: string;
  style?: CSSProperties;
}

export function FlintIn({
  children, play: active = true, preset = "gather", className, style, ...opts
}: FlintInProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const played = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!active || played.current || !node) return;
    let cancelled = false;
    // The grains are the entrance, so the finished view must not sit underneath them.
    // capture() draws a hidden root as it will show, which is what makes this safe.
    const wasHidden = node.style.visibility;
    if (!reducedMotion()) node.style.visibility = "hidden";
    const reveal = () => { node.style.visibility = wasHidden; };
    // Only the run that is still mounted plays. StrictMode mounts, unmounts and
    // mounts again, so the first capture is cancelled and the second one plays.
    capture(node).then((shot) => {
      if (cancelled || played.current) return;
      played.current = true;
      const { onDone, onArrive, to: _to, ...rest } = opts;
      const burst = play({ ...shot, ...rest, target: flintTarget(opts), preset, direction: "in" });
      // The child comes back the frame the last grain lands, underneath the mosaic, so the canvas
      // clearing has nothing left to reveal. onDone still waits for the burst itself to be over.
      void burst.settled.then(() => {
        if (cancelled) return;
        reveal();
        onArrive?.();
      });
      void burst.done.then(() => {
        if (cancelled) return;
        onDone?.();
      });
    }, reveal);
    return () => { cancelled = true; reveal(); };
  }, [active, preset]);

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
}

export interface UseFlintHoldOptions {
  holdMs?: number;
  grain?: number;
  duration?: number;
  onCommit?: () => void;
}

/** Hold-to-charge: the `charge` preset builds while pressed, fires on release. */
export function useFlintHold({
  holdMs = 1200, grain = 3, duration = 900, onCommit,
}: UseFlintHoldOptions = {}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const handle = useRef<BurstHandle | null>(null);
  const loop = useRef<number | null>(null);
  const press = useRef<{ at: number; released: boolean; cancelled: boolean; held: number } | null>(null);

  const stopLoop = () => {
    if (loop.current != null) cancelAnimationFrame(loop.current);
    loop.current = null;
  };

  // Unmounting mid-press leaves the burst and its frame loop behind otherwise.
  useEffect(() => () => {
    stopLoop();
    press.current = null;
    handle.current?.cancel();
    handle.current = null;
  }, []);

  const finish = (h: BurstHandle, held: number) => {
    stopLoop();
    // The charge amount is frozen at the level the hold reached; the release then plays the
    // fly-off from progress 0, so the grains keep their whole duration.
    h.aux.a0 = Math.min(1, held / holdMs);
    h.aux.a1 = held;
    h.release();
    handle.current = null;
    if (held >= holdMs) onCommit?.();
  };

  const pressHandlers = {
    onPointerDown: (e?: ReactPointerEvent<HTMLElement>) => {
      const node = ref.current;
      if (!node) return;
      // Keep the pointer on this element, so the release arrives even if the finger drifts off.
      if (e) try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* no real pointer */ }
      stopLoop();
      const p = { at: performance.now(), released: false, cancelled: false, held: 0 };
      press.current = p;
      void capture(node).then((shot) => {
        if (press.current !== p || p.cancelled) return;
        handle.current?.cancel();
        const h = play({ ...shot, preset: "charge", grain, duration, hold: true });
        handle.current = h;
        // Released before the snapshot was ready: play out the rest at once.
        if (p.released) { finish(h, p.held); return; }
        // The held view heats, frays and shakes on the way to full charge: a0 is the
        // charge amount, a1 the held time driving the wobble. Progress itself stays 0
        // until release, so nothing flies off while the press lasts.
        const tick = () => {
          if (press.current !== p || p.released || handle.current !== h) return;
          p.held = performance.now() - p.at;
          h.aux.a0 = Math.min(1, p.held / holdMs);
          h.aux.a1 = p.held;
          loop.current = requestAnimationFrame(tick);
        };
        loop.current = requestAnimationFrame(tick);
      }, () => { /* nothing to draw */ });
    },
    onPointerUp: () => {
      const p = press.current;
      if (!p || p.released) return;
      p.released = true;
      p.held = performance.now() - p.at;
      const h = handle.current;
      if (h) finish(h, p.held);
    },
    onPointerCancel: () => {
      const p = press.current;
      if (!p || p.released) return;
      p.released = true;
      p.cancelled = true;
      stopLoop();
      handle.current?.cancel();
      handle.current = null;
    },
  };

  return {
    ref,
    pressHandlers,
    style: { touchAction: "none", userSelect: "none" } as CSSProperties,
  };
}

export interface UseFlintPeelOptions {
  threshold?: number;
  grain?: number;
  duration?: number;
  onCommit?: () => void;
}

/** Drag-to-peel: pointer movement drives the fold, passing the threshold commits. */
export function useFlintPeel({
  threshold = 0.4, grain = 3, duration = 700, onCommit,
}: UseFlintPeelOptions = {}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const handle = useRef<BurstHandle | null>(null);
  const press = useRef<{
    released: boolean;
    cancelled: boolean;
    point: { x: number; y: number };
    maxPull: number;
  } | null>(null);
  const box = useRef({ left: 0, top: 0, w: 1, h: 1 });
  /** Where the press started, in local coordinates: the pull distance is measured from here. */
  const grab = useRef({ x: 0, y: 0 });
  const alive = useRef(true);
  // The fold replaces the node it peels, so the real view has to be out of the way while the flap is
  // in the air. Handing this to the caller was a documented step nobody remembered to take.
  const [peeling, setPeeling] = useState(false);

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
      press.current = null;
      handle.current?.cancel();
      handle.current = null;
    };
  }, []);

  /** Pointer position in the element's own coordinates; the radius feeds the tap point. */
  const local = (e: ReactPointerEvent<HTMLElement>) => ({
    x: e.clientX - box.current.left,
    y: e.clientY - box.current.top,
  });

  /** How far the finger has to travel before the peel commits, and the fold opens fully. */
  const pullLimit = () => Math.max(1, Math.min(box.current.w, box.current.h) * threshold);
  /** How far the finger has travelled, which is what the commit is measured against, not the fold. */
  const drag = useRef(0);

  /**
   * Where the pulled corner is, given where the finger is. The crease starts under the press and
   * travels inward as the pull grows, so peeling is a function of the drag distance; feeding the raw
   * pointer to the engine instead would plant the crease in the middle of the view on the frame you
   * grab it, and the sticker would snap half open.
   */
  const foldTo = (l: { x: number, y: number }) => {
    const g = grab.current, b = box.current;
    const inx = b.w / 2 - g.x, iny = b.h / 2 - g.y;
    const dl = Math.hypot(inx, iny) || 1;
    const px = l.x - g.x, py = l.y - g.y;
    const pull = Math.hypot(px, py);
    drag.current = pull;
    // Three times the press-to-centre run puts the crease well past the middle by the pull limit, so
    // the flap is free before the fly-off takes it. Mostly inward, but it tilts the way the finger goes.
    const s = Math.min(1, pull / pullLimit()) * 3 * dl;
    const hx = (inx / dl) * 0.6 + (pull > 0 ? (px / pull) * 0.4 : 0);
    const hy = (iny / dl) * 0.6 + (pull > 0 ? (py / pull) * 0.4 : 0);
    const hl = Math.hypot(hx, hy) || 1;
    return { a0: g.x + (hx / hl) * s, a1: g.y + (hy / hl) * s };
  };

  const finish = (p: NonNullable<typeof press.current>, h: BurstHandle) => {
    if (handle.current === h) handle.current = null;
    // Threshold is sticky: once the pull has crossed it, easing back toward the card before release
    // must not turn a committed peel into a spring-back.
    if (p.maxPull >= pullLimit()) {
      h.release();
      onCommit?.();
    } else h.cancel();
  };

  const gesture = {
    onPointerDown: (e?: ReactPointerEvent<HTMLElement>) => {
      if (e && ((e.button != null && e.button !== 0) || e.isPrimary === false)) return;
      const node = ref.current;
      if (!node) return;
      const r = node.getBoundingClientRect();
      box.current = { left: r.left, top: r.top, w: r.width || 1, h: r.height || 1 };
      if (e) try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* no real pointer */ }
      handle.current?.cancel();
      handle.current = null;
      setPeeling(false);
      // A press with no pointer peels the bottom right corner, the way flint({ preset: "peel" }) does.
      const g = e ? local(e) : { x: r.width, y: r.height };
      grab.current = g;
      drag.current = 0;
      const p = { released: false, cancelled: false, point: g, maxPull: 0 };
      press.current = p;
      void capture(node).then((shot) => {
        // Keep the active pointer's buffered position: image decoding can take long enough for a fast
        // mouse drag (even its pointerup) to arrive before the snapshot resolves.
        if (press.current !== p || p.cancelled) return;
        handle.current?.cancel();
        // n = [hand, anchor x, anchor y]: the fold starts under the finger at the anchor and the pull
        // drags it inward. Without the leading 1 the engine runs its own corner fold and never reads
        // the drag.
        const h = play({
          ...shot, preset: "peel", grain, duration, hold: true,
          n: [1, g.x, g.y],
        });
        handle.current = h;
        const f = foldTo(p.point);
        p.maxPull = Math.max(p.maxPull, drag.current);
        h.aux.a0 = f.a0;
        h.aux.a1 = f.a1;
        setPeeling(true);
        // The spring-back and the fly-off both bring the view back, and a superseded press must not
        // clear the one that is actually peeling.
        void h.done.then(() => {
          if (alive.current && press.current === p) setPeeling(false);
        });
        // A quick release is finalized as soon as its snapshot is ready, using the furthest pull.
        if (p.released) finish(p, h);
      }, () => {
        if (press.current === p && p.released && p.maxPull >= pullLimit()) onCommit?.();
      });
    },
    onPointerMove: (e: ReactPointerEvent<HTMLElement>) => {
      const p = press.current;
      if (!p || p.released || p.cancelled) return;
      p.point = local(e);
      const f = foldTo(p.point);
      p.maxPull = Math.max(p.maxPull, drag.current);
      const h = handle.current;
      if (!h) return;
      h.aux.a0 = f.a0;
      h.aux.a1 = f.a1;
    },
    onPointerUp: (e?: ReactPointerEvent<HTMLElement>) => {
      const p = press.current;
      if (!p || p.released || p.cancelled) return;
      if (e) {
        p.point = local(e);
        foldTo(p.point);
        p.maxPull = Math.max(p.maxPull, drag.current);
      }
      p.released = true;
      const h = handle.current;
      if (!h) return; // capture() is pending; its continuation will release or spring back.
      finish(p, h);
    },
    onPointerCancel: () => {
      const p = press.current;
      if (!p || p.released || p.cancelled) return;
      p.released = true;
      p.cancelled = true;
      handle.current?.cancel();
      handle.current = null;
    },
  };

  return {
    ref,
    gesture,
    peeling,
    style: { touchAction: "none", userSelect: "none", opacity: peeling ? 0 : 1 } as CSSProperties,
  };
}

/** Cross-fades two views by turning A into B with the `morph` variant. */
export function useFlintMorph() {
  const refA = useRef<HTMLDivElement | null>(null);
  const refB = useRef<HTMLDivElement | null>(null);
  const styleA: CSSProperties = { position: "relative" };
  const styleB: CSSProperties = { position: "absolute", inset: 0 };

  const morph = useCallback(async ({
    grain = 4, duration = 1100, reverse = false,
  }: { grain?: number; duration?: number; reverse?: boolean } = {}) => {
    const a = refA.current, b = refB.current;
    if (!a || !b) return;
    const [shotA, shotB] = await Promise.all([capture(a), capture(b)]);
    await runMorph(reverse ? shotB : shotA, reverse ? shotA : shotB, { grain, duration }).done;
  }, []);

  return { refA, refB, styleA, styleB, morph };
}
