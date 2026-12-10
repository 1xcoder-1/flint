"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Highlighted } from "@/components/highlight";
import { copyText } from "@/components/clipboard";
import { glyphCells } from "@/lib/fx-data";

/* ---------- icons (exact upstream markup) ---------- */

export function CopyIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4">
      <rect x="5" y="5" width="8.5" height="8.5" rx="2" />
      <path d="M11 5V3.5A1.5 1.5 0 0 0 9.5 2h-6A1.5 1.5 0 0 0 2 3.5v6A1.5 1.5 0 0 0 3.5 11H5" />
    </svg>
  );
}

export function BinIcon({ count }: { count?: number }) {
  return (
    <>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19.5 5.5l-.62 10.03c-.16 2.56-.24 3.84-.88 4.76a4 4 0 0 1-1.2 1.13C15.84 22 14.56 22 12 22c-2.57 0-3.86 0-4.82-.59a4 4 0 0 1-1.2-1.13c-.64-.92-.72-2.2-.87-4.77L4.5 5.5" />
        <path d="M3 5.5h18M16.06 5.5l-.69-1.41c-.45-.94-.68-1.4-1.07-1.7a2 2 0 0 0-.27-.17C13.59 2 13.07 2 12.03 2c-1.06 0-1.6 0-2.04.23a2 2 0 0 0-.28.18c-.4.3-.62.79-1.06 1.76L8.05 5.5M9.5 16.5v-6M14.5 16.5v-6" />
      </svg>
      <span className="bin-count" hidden={!count}>{count ?? 0}</span>
    </>
  );
}

const BpIcon = ({ d }: { d: string }) => (
  <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);
export const DoIcon = () => <BpIcon d="m3.5 8.5 3 3 6-7" />;
export const DontIcon = () => <BpIcon d="m4.5 4.5 7 7M11.5 4.5l-7 7" />;

/* ---------- copy behaviour ([data-copy] in upstream app.js) ---------- */

function useCopy() {
  const [done, setDone] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const copy = (root: HTMLElement | null) => {
    const code = root?.closest(".code, .cmd")?.querySelector("code")?.innerText ?? "";
    if (!code) return;
    setDone(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setDone(false), 900);
    void copyText(code);
  };
  return { done, copy };
}

/* ---------- code pane: flint .code + working copy + highlighting ---------- */

export function FxCode({ code, title, lang = "tsx" }: { code: string; title?: string; lang?: string }) {
  const { done, copy } = useCopy();
  return (
    <div className="code">
      {title
        ? (
            <div className="code-head">
              <span>{title}</span>
              <span className="code-lang">{lang}</span>
            </div>
          )
        : null}
      <button type="button" className={`icon-btn code-copy${done ? " done" : ""}`} aria-label="Copy code" onClick={(e) => copy(e.currentTarget)}>
        <CopyIcon />
      </button>
      <div className="code-body">
        <Highlighted code={code} lang={lang} />
      </div>
    </div>
  );
}

export function FxCmd({ command }: { command: string }) {
  const { done, copy } = useCopy();
  return (
    <div className="cmd">
      <span className="cmd-dollar">$</span>
      <code>{command}</code>
      <button type="button" className={`icon-btn${done ? " done" : ""}`} aria-label="Copy command" onClick={(e) => copy(e.currentTarget)}>
        <CopyIcon />
      </button>
    </div>
  );
}

/* ---------- the demo card (the one the stages and playgrounds show) ---------- */

/** The demo card, the same one on every effect page. Solid fills only: the grain capture
    draws no gradients or shadows. `b` is the second card the morph swaps to. */
export function CreditCard({ variant = "a", className = "", style, ...rest }: {
  variant?: "a" | "b"; className?: string; style?: CSSProperties;
} & React.HTMLAttributes<HTMLDivElement>) {
  const b = variant === "b";
  return (
    <div className={`cc-card demo-card${b ? " cc-alt" : ""}${className ? ` ${className}` : ""}`} style={style} {...rest}>
      <svg className="cc-art" viewBox="0 0 320 202" aria-hidden="true">
        <circle cx="282" cy="28" r="75" fill="#ffffff" fillOpacity=".07" />
        <circle cx="304" cy="70" r="75" fill="#ffffff" fillOpacity=".05" />
      </svg>
      <div className="cc-top">
        <span className="cc-bank">Flint Bank</span>
        <svg className="cc-cl" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          <path d="M7.5 8.5a5 5 0 0 1 0 7M11 6a8.5 8.5 0 0 1 0 12M14.5 3.5a12 12 0 0 1 0 17" />
        </svg>
      </div>
      <svg className="cc-chip" viewBox="0 0 40 30" aria-hidden="true">
        <defs>
          <linearGradient id="cc-chip-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#F6E7B0" /><stop offset=".5" stopColor="#D9B865" /><stop offset="1" stopColor="#F3DE98" />
          </linearGradient>
        </defs>
        <rect x=".5" y=".5" width="39" height="29" rx="6" fill="url(#cc-chip-g)" stroke="rgba(120,90,20,.35)" />
        <path d="M14 .5v29M26 .5v29M.5 10h13.5M26 10h13.5M.5 20h13.5M26 20h13.5M14 15h12" stroke="rgba(120,90,20,.38)" fill="none" />
      </svg>
      <span className="cc-num">{b ? "•••• •••• •••• 8801" : "•••• •••• •••• 4242"}</span>
      <div className="cc-foot">
        <div className="cc-col">
          <span className="cc-lbl">Card Holder</span>
          <span className="cc-val">{b ? "Sam Okafor" : "Alex Morgan"}</span>
        </div>
        <div className="cc-col">
          <span className="cc-lbl">Valid thru</span>
          <span className="cc-val">12/28</span>
        </div>
        <span className="cc-visa">VISA</span>
      </div>
    </div>
  );
}

/* ---------- page head glyph ---------- */

export function HeadGlyph({ id, size = 26 }: { id: string; size?: number }) {
  return (
    <span className="glyph-lg">
      <svg width={size} height={size} viewBox="0 0 18 18" aria-hidden="true">
        {glyphCells(id).map((p, i) => (p.kind === "rect"
          ? (
              <rect key={i} x={p.x} y={p.y} width="2.2" height="2.2" rx=".4" fill={p.warm ? "var(--accent)" : "currentColor"} opacity={p.o}
                transform={p.rot ? `rotate(${p.rot} ${(p.x + 1.1).toFixed(2)} ${(p.y + 1.1).toFixed(2)})` : undefined} />
            )
          : (
              <circle key={i} cx={p.cx} cy={p.cy} r="1.05" fill={p.warm ? "var(--accent)" : "currentColor"} opacity={p.o} />
            )))}
      </svg>
    </span>
  );
}

/* ---------- panel controls ---------- */

export function Chip({ on, disabled, children, onClick }: {
  on?: boolean; disabled?: boolean; children: ReactNode; onClick?: () => void;
}) {
  return (
    <button type="button" className={`chip${on ? " on" : ""}`} aria-pressed={on} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  );
}

export function Group({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="ctl" role="group" aria-label={label}>
      <p className="ctl-label">{label}</p>
      <div className="chips">{children}</div>
    </div>
  );
}

/**
 * Slider that reads the pointer continuously instead of in `step` clicks and
 * glides the fill after the cursor. A native range input quantises the thumb to
 * `step` (12px jumps on the grain scale), which reads as stutter; here the fill
 * is driven from the pointer position on the next frame while the value still
 * lands on the nearest step, so the number stays clean and the motion does not.
 * Every gesture is one rAF loop, so a fast drag commits at most once per frame
 * no matter how many pointer events fire.
 */
export function RangeCtl({ label, value, min, max, step, text, onChange }: {
  label: string; value: number; min: number; max: number; step: number;
  text: string; onChange: (n: number) => void;
}) {
  const [shown, setShown] = useState(value);
  const rail = useRef<HTMLLabelElement | null>(null);
  const shownValue = useRef(value);
  const aimValue = useRef(value);
  const committed = useRef(value);
  const frame = useRef<number | null>(null);
  const dragging = useRef(false);

  /* The parent re-creates its handler every render; the rAF loop must not
     capture a stale one. */
  const emit = useRef(onChange);
  useEffect(() => { emit.current = onChange; });

  const snap = useCallback((n: number) => {
    const clamped = Math.min(max, Math.max(min, n));
    const q = min + Math.round((clamped - min) / step) * step;
    return Math.round(q * 1000) / 1000;
  }, [min, max, step]);

  const tick = useCallback(() => {
    frame.current = null;
    const aim = aimValue.current;
    const at = shownValue.current;
    const gap = aim - at;
    /* 0.45 per frame settles in ~5 frames: it trails the cursor just enough to
       read as motion, never as input lag. */
    const next = Math.abs(gap) < (max - min) * 0.002 ? aim : at + gap * 0.45;
    shownValue.current = next;
    setShown(next);
    const q = snap(next);
    if (q !== committed.current) {
      committed.current = q;
      emit.current(q);
    }
    if (next !== aim) frame.current = requestAnimationFrame(tick);
  }, [max, min, snap]);

  const aim = useCallback((n: number) => {
    aimValue.current = n;
    if (frame.current == null) frame.current = requestAnimationFrame(tick);
  }, [tick]);

  useEffect(() => () => { if (frame.current != null) cancelAnimationFrame(frame.current); }, []);

  /* Presets, mode switches and arrow keys move the value from outside. A value
     this slider just reported is not a jump, so the glide keeps its last frames. */
  useEffect(() => {
    if (dragging.current || committed.current === value) return;
    if (frame.current != null) { cancelAnimationFrame(frame.current); frame.current = null; }
    aimValue.current = value;
    shownValue.current = value;
    committed.current = value;
    setShown(value);
  }, [value]);

  const at = (clientX: number) => {
    const box = rail.current?.getBoundingClientRect();
    if (!box || !box.width) return aimValue.current;
    const t = Math.min(1, Math.max(0, (clientX - box.left) / box.width));
    return min + t * (max - min);
  };

  const onDown = (e: React.PointerEvent<HTMLSpanElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    e.preventDefault();
    dragging.current = true;
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* pointer already gone */ }
    aim(at(e.clientX));
  };
  const onMove = (e: React.PointerEvent<HTMLSpanElement>) => {
    if (!dragging.current) return;
    aim(at(e.clientX));
  };
  const onUp = (e: React.PointerEvent<HTMLSpanElement>) => {
    if (!dragging.current) return;
    dragging.current = false;
    try { e.currentTarget.releasePointerCapture(e.pointerId); } catch { /* already released */ }
    /* Land the fill exactly on the value that will be reported. */
    aim(snap(at(e.clientX)));
  };

  const p = ((shown - min) / (max - min)) * 100;
  return (
    <div className="ctl">
      <label className="slider" ref={rail} style={{ "--p": `${p}%` } as CSSProperties}>
        <span>{label}</span>
        <output className="slider-val">{text}</output>
        {/* The visible track is the fill above; this span only takes the pointer
            (and keyboard focus) so the drag can be read continuously. */}
        <span
          className="slider-hit"
          role="slider"
          tabIndex={0}
          aria-label={label}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={value}
          aria-valuetext={text}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          onKeyDown={(e) => {
            const delta = e.key === "ArrowRight" || e.key === "ArrowUp" ? step
              : e.key === "ArrowLeft" || e.key === "ArrowDown" ? -step
                : e.key === "PageUp" ? step * 10
                  : e.key === "PageDown" ? -step * 10 : 0;
            if (!delta) return;
            e.preventDefault();
            aim(snap((aimValue.current ?? value) + delta));
          }}
        />
      </label>
    </div>
  );
}

export function SwitchCtl({ label, on, onChange }: { label: string; on: boolean; onChange: () => void }) {
  return (
    <div className="ctl ctl-row">
      <span>{label}</span>
      <button type="button" className={`switch${on ? " on" : ""}`} role="switch" aria-checked={on} aria-label={label} onClick={onChange} />
    </div>
  );
}
