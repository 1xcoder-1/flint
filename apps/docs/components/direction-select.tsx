"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

/** Aceternity's Direction Aware Selection, measured from the live demo:
 * frame border rgb(48,116,254) 2px, four 8px corner handles at -5px with
 * the page background as fill, and a live W × H tag under the frame whose
 * digits roll like odometers. The spring bounce is the demo's 0.15. */
const SPRING = { stiffness: 220, damping: 20 };

interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

interface DirCtx {
  hover: (el: HTMLElement) => void;
  unhover: (el: HTMLElement) => void;
  register: (el: HTMLElement, id: string, active: boolean) => void;
}

const Ctx = createContext<DirCtx | null>(null);

const reduced = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** One odometer digit column, exactly like the demo's tag markup.
 * Roll step is the digit box height (12px in CSS) in px, not em — em
 * would ride on the tag's 11px font-size and leave half of the next
 * digit peeking into the window. */
function Digit({ value }: { value: number }) {
  return (
    <span className="ds-digit-col" aria-hidden>
      <span
        className="ds-digit-roll"
        style={{ transform: `translateY(-${value * 12}px)` }}
      >
        {["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"].map((d) => (
          <span key={d} className="ds-digit">
            {d}
          </span>
        ))}
      </span>
    </span>
  );
}

function Odometer({ n }: { n: number }) {
  return (
    <>
      {String(Math.max(0, Math.round(n)))
        .split("")
        .map((d, i) => (
          <Digit key={i} value={Number(d)} />
        ))}
    </>
  );
}

export interface WordProps {
  children: ReactNode;
  /** Stable identity for this word; the host parks its selection frame on
   * whichever registered word is flagged active (the current nav link). */
  id?: string;
  /** Keep the selection frame parked on this word while nothing is hovered. */
  active?: boolean;
}

/** A selectable word: muted until the pointer reaches it, then it fills
 * with the bright colour from the edge the pointer came in, and the
 * selection frame slides over from the previous word. */
export function Word({ children, id, active }: WordProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);
  const ctx = useContext(Ctx);

  /* Publish the node (and its active flag) to the host so the frame can rest
     on the current selection, not only under the pointer. */
  useEffect(() => {
    if (!id) return;
    const el = ref.current;
    if (!el) return;
    ctx?.register(el, id, !!active);
  }, [ctx, id, active]);

  useEffect(() => {
    const el = ref.current;
    const fill = fillRef.current;
    if (!el || !fill) return;
    const clipFor = (dir: string) =>
      dir === "left"
        ? "inset(0 100% 0 0)"
        : dir === "right"
          ? "inset(0 0 0 100%)"
          : dir === "top"
            ? "inset(0 0 100% 0)"
            : "inset(100% 0 0 0)";
    /* The header hides the fill layer. Skip its style work there so hovering
       a nav link never forces a synchronous layout pass. */
    let hasFill = false;
    const fillVisible = () => {
      hasFill = getComputedStyle(fill).display !== "none";
      return hasFill;
    };
    let raf = 0;
    const enter = (event: PointerEvent) => {
      if (fillVisible()) {
        const r = el.getBoundingClientRect();
        const sides: Array<[string, number]> = [
          ["left", event.clientX - r.left],
          ["right", r.right - event.clientX],
          ["top", event.clientY - r.top],
          ["bottom", r.bottom - event.clientY],
        ];
        const dir = sides.reduce((a, b) => (b[1] < a[1] ? b : a))[0];
        cancelAnimationFrame(raf);
        fill.style.transition = "none";
        fill.style.clipPath = clipFor(dir);
        // Commit the hidden clip on the next frame instead of reading
        // offsetWidth (a forced reflow), then sweep the fill in.
        if (reduced()) {
          fill.style.clipPath = "inset(0 0 0 0)";
        } else {
          raf = requestAnimationFrame(() => {
            raf = requestAnimationFrame(() => {
              fill.style.transition = "";
              fill.style.clipPath = "inset(0 0 0 0)";
            });
          });
        }
      }
      ctx?.hover(el);
    };
    const leave = () => {
      if (hasFill) {
        cancelAnimationFrame(raf);
        fill.style.transition = "";
        fill.style.clipPath = "inset(0 100% 0 0)";
      }
      ctx?.unhover(el);
    };
    const focus = () => {
      if (fillVisible()) {
        cancelAnimationFrame(raf);
        fill.style.clipPath = "inset(0 0 0 0)";
      }
      ctx?.hover(el);
    };
    const blur = leave;
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("focus", focus);
    el.addEventListener("blur", blur);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("focus", focus);
      el.removeEventListener("blur", blur);
    };
  }, [ctx]);

  return (
    <span ref={ref} className="ds-word" tabIndex={0}>
      {children}
      <span ref={fillRef} className="ds-word-fill" aria-hidden>
        {children}
      </span>
    </span>
  );
}

export interface DirectionSelectProps {
  children: ReactNode;
  className?: string;
  /** When set, the frame parks on the registered Word whose id matches this
   * whenever the pointer is not over any word, instead of disappearing. */
  activeId?: string;
}

/** Wrap a sentence; every <Word> inside becomes a selectable layer. */
export function DirectionSelect({
  children,
  className,
  activeId,
}: DirectionSelectProps) {
  // Must be an inline element: DirectionSelect renders inside <p> in the hero,
  // and a <div> child of <p> is invalid HTML (causes a hydration error).
  const hostRef = useRef<HTMLSpanElement>(null);
  const frameRef = useRef<HTMLSpanElement>(null);
  const tagRef = useRef<HTMLSpanElement>(null);
  const [dims, setDims] = useState({ w: 0, h: 0 });
  const dimsRef = useRef({ w: 0, h: 0 });
  const active = useRef<Set<HTMLElement>>(new Set());
  // The frame stays "visible" through the tiny gap between two words, so
  // moving from one word to the next glides with the spring instead of
  // snapping. It only truly hides after a short grace period.
  const visible = useRef(false);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const target = useRef<Rect | null>(null);
  const cur = useRef<Rect>({ x: 0, y: 0, w: 0, h: 0 });
  const vel = useRef<Rect>({ x: 0, y: 0, w: 0, h: 0 });
  const raf = useRef(0);
  const last = useRef(0);
  /* The frame no longer vanishes on leave: it falls back ("parks") on the
     word the host was told is the current selection. */
  const registry = useRef(new Map<string, { el: HTMLElement; active: boolean }>());

  const measure = useCallback((el: HTMLElement): Rect | null => {
    const host = hostRef.current;
    if (!host) return null;
    const hr = host.getBoundingClientRect();
    const wr = el.getBoundingClientRect();
    return { x: wr.left - hr.left, y: wr.top - hr.top, w: wr.width, h: wr.height };
  }, []);

  /* Paint the frame directly on the DOM node. The spring in tick() runs at
     60fps, so keeping it out of React state avoids a full re-render per frame
     and keeps the navbar hover response smooth. The odometer only updates
     when the rounded width or height changes. */
  const paint = useCallback((r: Rect | null, visibleNow: boolean) => {
    const el = frameRef.current;
    if (!el) return;
    if (!r) {
      el.style.opacity = "0";
      return;
    }
    el.style.transform = `translate(${r.x}px, ${r.y}px)`;
    el.style.width = `${r.w}px`;
    el.style.height = `${r.h}px`;
    el.style.opacity = visibleNow ? "1" : "0";
    if (tagRef.current) {
      tagRef.current.style.left = `${r.w / 2}px`;
      tagRef.current.style.top = `${r.h}px`;
    }
    const w = Math.max(0, Math.round(r.w));
    const h = Math.max(0, Math.round(r.h));
    if (w !== dimsRef.current.w || h !== dimsRef.current.h) {
      dimsRef.current = { w, h };
      setDims({ w, h });
    }
  }, []);

  useEffect(() => {
    if (active.current.size) return;
    /* The current selection moved while nothing is hovered: put the parked
       frame onto the new word immediately. */
    const entry = activeId ? registry.current.get(activeId) : undefined;
    if (entry?.active) {
      const next = measure(entry.el);
      if (next) {
        if (hideTimer.current) {
          clearTimeout(hideTimer.current);
          hideTimer.current = null;
        }
        visible.current = true;
        cur.current = next;
        vel.current = { x: 0, y: 0, w: 0, h: 0 };
        target.current = next;
        paint(next, true);
      }
      return;
    }
    /* The selection went away (e.g. navigating back to the home page, where no
       section is in view yet): un-park, or the frame and its size tag would
       stay frozen on the last word forever. */
    if (!activeId) {
      if (hideTimer.current) {
        clearTimeout(hideTimer.current);
        hideTimer.current = null;
      }
      visible.current = false;
      target.current = null;
      paint(null, false);
    }
  }, [activeId, measure, paint]);

  const tick = useCallback((now: number) => {
    raf.current = 0;
    const t = target.current;
    if (!t) return;
    const dt = Math.min((now - (last.current || now)) / 1000, 0.034);
    last.current = now;
    let moving = false;
    (["x", "y", "w", "h"] as const).forEach((k) => {
      const force =
        SPRING.stiffness * (t[k] - cur.current[k]) -
        SPRING.damping * vel.current[k];
      vel.current[k] += force * dt;
      cur.current[k] += vel.current[k] * dt;
      if (
        Math.abs(t[k] - cur.current[k]) > 0.1 ||
        Math.abs(vel.current[k]) > 0.1
      )
        moving = true;
    });
    paint(cur.current, true);
    if (moving) raf.current = requestAnimationFrame(tick);
  }, [paint]);

  const ctx = useMemo<DirCtx>(
    () => ({
      hover: (el) => {
        const host = hostRef.current;
        if (!host) return;
        if (hideTimer.current) {
          clearTimeout(hideTimer.current);
          hideTimer.current = null;
        }
        active.current.add(el);
        const hr = host.getBoundingClientRect();
        const wr = el.getBoundingClientRect();
        const next: Rect = {
          x: wr.left - hr.left,
          y: wr.top - hr.top,
          w: wr.width,
          h: wr.height,
        };
        if (!visible.current || reduced()) {
          // First appearance (or reduced motion): snap onto the word so the
          // frame is correct even before the spring has a chance to tick.
          visible.current = true;
          cur.current = next;
          vel.current = { x: 0, y: 0, w: 0, h: 0 };
          target.current = next;
          paint(next, true);
          return;
        }
        // Already on a word: spring-glide to the new one.
        target.current = next;
        if (!raf.current) {
          last.current = performance.now();
          raf.current = requestAnimationFrame(tick);
        }
      },
      unhover: (el) => {
        active.current.delete(el);
        if (!active.current.size && !hideTimer.current) {
          // Grace period: a hover on the next word (across the space between)
          // cancels this and glides instead of re-snapping. With a current
          // selection (activeId) the frame parks there instead of hiding.
          hideTimer.current = setTimeout(() => {
            hideTimer.current = null;
            const entry = activeId
              ? registry.current.get(activeId)
              : undefined;
            const next =
              entry?.active && entry.el.isConnected
                ? measure(entry.el)
                : null;
            if (next) {
              visible.current = true;
              cur.current = next;
              vel.current = { x: 0, y: 0, w: 0, h: 0 };
              target.current = next;
              paint(next, true);
              return;
            }
            visible.current = false;
            target.current = null;
            paint(null, false);
          }, 160);
        }
      },
      register: (el, id, active) => {
        registry.current.set(id, { el, active });
      },
    }),
    [tick, activeId, measure, paint],
  );

  useEffect(
    () => () => {
      if (raf.current) cancelAnimationFrame(raf.current);
      if (hideTimer.current) clearTimeout(hideTimer.current);
    },
    [],
  );

  return (
    <Ctx.Provider value={ctx}>
      <span ref={hostRef} className={`ds ${className || ""}`}>
        {children}
        <span
          ref={frameRef}
          aria-hidden
          className="ds-frame"
          style={{ opacity: 0 }}
        >
          <span className="ds-handle ds-handle-tl" />
          <span className="ds-handle ds-handle-tr" />
          <span className="ds-handle ds-handle-br" />
          <span className="ds-handle ds-handle-bl" />
          <span ref={tagRef} className="ds-tag" style={{ left: 0, top: 0 }}>
            <Odometer n={dims.w} />
            <span className="ds-times">×</span>
            <Odometer n={dims.h} />
          </span>
        </span>
      </span>
    </Ctx.Provider>
  );
}
