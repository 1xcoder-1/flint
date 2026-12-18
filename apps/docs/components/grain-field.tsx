"use client";

import { useEffect, useRef } from "react";

/* The page's paper.
   A fixed lattice of printed dots that travels with the scroll and comes
   apart under the pointer — the product's own gesture at the scale of the
   whole page. Drawn on one canvas so no DOM is involved and nothing under it
   loses a hover, a click or a text selection.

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
    let drift = 0;
    let breathe: Animation | null = null;
    let breatheTimer = 0;

    const pointer = { x: -1e4, y: -1e4, tx: -1e4, ty: -1e4, over: false };

    /* Paint the lattice once. The canvas is SPACING px taller than the view,
       and scroll only moves it with a transform, so scrolling never repaints
       this canvas. */
    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      const reach = RADIUS * RADIUS;
      const liveScatter = !reduce && strength > 0.004 && pointer.x > -9000;
      const px = pointer.x;
      const py = pointer.y + drift;

      for (let gy = 0; gy * SPACING < height; gy++) {
        const baseY = gy * SPACING + 0.75;

        for (let gx = 0; gx * SPACING < width; gx++) {
          const baseX = gx * SPACING + 0.75;
          const n = noise(gx, gy);

          let x = baseX;
          let y = baseY;
          let size = n > 0.968 ? 1.5 : 1.25;
          let alpha =
            n > 0.968 ? 0.3 : DENSITY * (0.86 + 0.14 * Math.sin(n * 6.2832));
          let hot = false;

          if (liveScatter) {
            const dx = x - px;
            const dy = y - py;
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

    const applyDrift = () => {
      drift = ((Math.round(window.scrollY) % SPACING) + SPACING) % SPACING;
      canvas.style.transform = `translate3d(0, ${-drift}px, 0)`;
    };

    const kick = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    /* Slow dot breathing on the compositor: the canvas itself stays static, so
       the whole page keeps its quiet pulse without repainting on scroll. */
    const stopBreathe = () => {
      if (breathe) {
        breathe.cancel();
        breathe = null;
      }
    };
    const startBreathe = () => {
      stopBreathe();
      if (reduce || typeof canvas.animate !== "function") return;
      breathe = canvas.animate(
        [{ opacity: 1 }, { opacity: 0.86 }, { opacity: 1 }],
        { duration: 11400, iterations: Infinity, easing: "ease-in-out" },
      );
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
      draw();
      if (!ready) {
        ready = true;
        canvas.dataset.ready = "true";
        if (!reduce) breatheTimer = window.setTimeout(startBreathe, 800);
      }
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
      if (reduce) {
        draw();
      } else {
        /* Ease the scatter toward the pointer; redraw only while it moves. */
        kick();
      }
    };

    const onLeave = () => {
      pointer.over = false;
      if (!reduce && pointer.x > -9000) kick();
    };

    const ease = () => {
      pointer.x += (pointer.tx - pointer.x) * 0.18;
      pointer.y += (pointer.ty - pointer.y) * 0.18;
      strength += ((pointer.over ? 1 : 0) - strength) * 0.08;
      if (strength < 0.004) strength = 0;
    };

    /* Ease the pointer scatter on frame; paint only while it is changing. */
    const tick = () => {
      frame = 0;
      if (reduce) return;
      ease();
      draw();
      const moving =
        Math.abs(pointer.tx - pointer.x) > 0.05 ||
        Math.abs(pointer.ty - pointer.y) > 0.05 ||
        Math.abs((pointer.over ? 1 : 0) - strength) > 0.004;
      if (moving) frame = requestAnimationFrame(tick);
    };

    const onMotion = () => {
      reduce = motion.matches;
      cancelAnimationFrame(frame);
      frame = 0;
      window.clearTimeout(breatheTimer);
      stopBreathe();
      draw();
      if (!reduce) startBreathe();
    };

    const resize = new ResizeObserver(() => {
      measure();
    });
    resize.observe(canvas);

    applyDrift();
    measure();

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("blur", onLeave);
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("scroll", applyDrift, { passive: true });
    motion.addEventListener("change", onMotion);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(breatheTimer);
      stopBreathe();
      resize.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("blur", onLeave);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", applyDrift);
      motion.removeEventListener("change", onMotion);
    };
  }, []);

  return <canvas className="grain-field" ref={ref} aria-hidden="true" />;
}
