"use client";

import { useEffect, useRef } from "react";

/* The page's paper.
   A fixed lattice of printed dots that travels with the scroll, breathes
   slowly, and comes apart under the pointer — the product's own gesture at
   the scale of the whole page. Drawn on one canvas so no DOM is involved and
   nothing under it loses a hover, a click or a text selection.

   INK and ACCENT mirror --color-fg and --color-accent in globals.css. The
   canvas cannot read CSS custom properties cheaply per frame, so they are
   repeated here and nowhere else. */

const SPACING = 22;
const RADIUS = 170;
const DENSITY = 0.12;
const PEAK = 0.4;
const LEVELS = 24;
const INK = "242,242,243";
const ACCENT = "168,189,118";

function ramp(rgb: string) {
  return Array.from({ length: LEVELS }, (_, i) => {
    const alpha = (i / (LEVELS - 1)) * PEAK;
    return `rgba(${rgb},${alpha.toFixed(3)})`;
  });
}

const INK_RAMP = ramp(INK);
const ACCENT_RAMP = ramp(ACCENT);

function level(alpha: number) {
  if (alpha <= 0.004) return -1;
  return Math.min(LEVELS - 1, Math.round((alpha / PEAK) * (LEVELS - 1)));
}

/* Deterministic per-cell noise: the lattice must not re-shuffle every frame. */
function noise(ix: number, iy: number) {
  const v = Math.sin(ix * 127.1 + iy * 311.7) * 43758.5453;
  return v - Math.floor(v);
}

export function GrainField() {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduce = motion.matches;

    let width = 0;
    let height = 0;
    let left = 0;
    let dpr = 1;
    let frame = 0;
    let strength = 0;

    const pointer = { x: -1e4, y: -1e4, tx: -1e4, ty: -1e4, over: false };

    const draw = (now: number, still: boolean) => {
      ctx.clearRect(0, 0, width, height);

      const time = still ? 0 : now / 1000;
      const driftX = ((Math.round(window.scrollX) % SPACING) + SPACING) % SPACING;
      const driftY = ((Math.round(window.scrollY) % SPACING) + SPACING) % SPACING;

      if (!still) {
        pointer.x += (pointer.tx - pointer.x) * 0.18;
        pointer.y += (pointer.ty - pointer.y) * 0.18;
        strength += ((pointer.over ? 1 : 0) - strength) * 0.08;
        if (strength < 0.004) strength = 0;
      }

      const reach = RADIUS * RADIUS;

      for (let gy = 0; gy * SPACING - driftY < height; gy++) {
        const baseY = gy * SPACING - driftY + 0.75;

        for (let gx = 0; gx * SPACING - driftX < width; gx++) {
          const baseX = gx * SPACING - driftX + 0.75;
          const n = noise(gx, gy);

          let x = baseX;
          let y = baseY;
          let size = n > 0.968 ? 1.5 : 1.25;
          let alpha =
            n > 0.968 ? 0.3 : DENSITY * (0.86 + 0.14 * Math.sin(time * 0.55 + n * 6.2832));
          let hot = false;

          if (strength > 0 && pointer.x > -9000) {
            const dx = x - pointer.x;
            const dy = y - pointer.y;
            const d2 = dx * dx + dy * dy;

            if (d2 < reach) {
              const d = Math.sqrt(d2) || 1;
              const fall = 1 - d / RADIUS;
              const e = fall * fall * strength;

              /* Push outward along the radius, then scatter by the cell's own
                 grain so the edge breaks up instead of forming a ring. */
              x += (dx / d) * e * 15 + (noise(gx + 13, gy + 5) - 0.5) * e * 18;
              y += (dy / d) * e * 15 + (noise(gx + 5, gy + 17) - 0.5) * e * 18;

              alpha *= 1 - e * 1.25;
              size += e * 1.05;
              hot = e > 0.55;
            }
          }

          const li = level(hot ? alpha * 0.85 : alpha);
          if (li < 0) continue;

          ctx.fillStyle = hot ? ACCENT_RAMP[li] : INK_RAMP[li];
          ctx.fillRect(x - size / 2, y - size / 2, size, size);
        }
      }
    };

    let ready = false;

    const measure = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      left = rect.left;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      /* Paint once now, so the field is never blank while the first frame is
         pending (rAF is throttled in a background tab). */
      draw(performance.now(), true);
      if (!ready) {
        ready = true;
        canvas.dataset.ready = "true";
      }
    };

    const start = () => {
      cancelAnimationFrame(frame);
      if (reduce) {
        draw(performance.now(), true);
        return;
      }
      const loop = (now: number) => {
        draw(now, false);
        frame = requestAnimationFrame(loop);
      };
      frame = requestAnimationFrame(loop);
    };

    const onMove = (event: PointerEvent) => {
      pointer.tx = event.clientX - left;
      pointer.ty = event.clientY;
      const inside =
        pointer.tx >= 0 && pointer.tx <= width && pointer.ty >= 0 && pointer.ty <= height;
      if (inside && pointer.x < -9000) {
        pointer.x = pointer.tx;
        pointer.y = pointer.ty;
      }
      pointer.over = inside;
    };

    const onLeave = () => {
      pointer.over = false;
    };

    const onMotion = () => {
      reduce = motion.matches;
      start();
    };

    const onScroll = () => {
      if (reduce) draw(performance.now(), true);
    };

    const resize = new ResizeObserver(() => {
      measure();
      if (reduce) draw(performance.now(), true);
    });
    resize.observe(canvas);

    measure();
    start();

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("blur", onLeave);
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    motion.addEventListener("change", onMotion);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("blur", onLeave);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onScroll);
      motion.removeEventListener("change", onMotion);
    };
  }, []);

  return <canvas className="grain-field" ref={ref} aria-hidden="true" />;
}
