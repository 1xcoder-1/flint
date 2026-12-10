"use client";

import { useCallback, useDeferredValue, useEffect, useRef, useState } from "react";
import {
  FlintIn, useFlint, useFlintHold, useFlintMorph, type SwashPreset,
} from "@flintt/react-flint";
import {
  FLINGS, ORIGINS,
  caps, defaultsFor, durationDef, fxSnippet, hintFor, type FxSettings,
} from "@/lib/fx-data";
import { BinIcon, Chip, CreditCard, FxCode, Group, RangeCtl, SwitchCtl } from "./fx-kit";

/**
 * The flint playground, ported to React: same control model, same hints,
 * code panes that regenerate on every change, gestures on the live card.
 */
export function FxPlayground({ id, title }: { id: string; title: string }) {
  const [s, setS] = useState<FxSettings>(() => defaultsFor(id));
  const [busy, setBusy] = useState(false);
  const [gone, setGone] = useState(false);
  const [onB, setOnB] = useState(false);
  const [bin, setBin] = useState(0);
  const [drag, setDrag] = useState(0);
  // FlintIn plays the frame it mounts, so a replay under the component driver is a remount.
  const [mountKey, setMountKey] = useState(0);
  const alive = useRef(true);
  useEffect(() => {
    // Re-arm on every id: navigating between effects (or a fast refresh) runs the cleanup
    // below, and the settled callbacks must not stay switched off afterwards.
    alive.current = true;
    return () => { alive.current = false; };
  }, [id]);
  useEffect(() => { setS(defaultsFor(id)); setOnB(false); setBin(0); setGone(false); setDrag(0); setBusy(false); setMountKey(0); }, [id]);

  const c = caps(id, s);
  const comp = c.driver && s.driver === "component";
  const buzz = useCallback(() => { if (s.haptics) navigator.vibrate?.(12); }, [s.haptics]);

  /* engines */
  const gen = useFlint<HTMLDivElement>();
  // A committed hold takes the card with it: hide it at the commit and put it back
  // once the grains have flown, the same beat the automatic presets use.
  const commit = useCallback(() => { setGone(true); after(Math.max(900, s.duration + 120)); }, [s.duration]);
  const hold = useFlintHold({
    holdMs: (s.knob as number) ?? 1200, grain: s.grain, duration: s.duration,
    onCommit: commit,
  });
  const m = useFlintMorph();
  const binRef = useRef<HTMLSpanElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);

  const attach = useCallback((n: HTMLDivElement | null) => {
    cardRef.current = n;
    gen.ref.current = n;
    hold.ref.current = n;
    m.refA.current = n;
  }, []);
  const attachB = useCallback((n: HTMLDivElement | null) => { m.refB.current = n; }, []);

  const after = (ms: number) => { setTimeout(() => alive.current && setGone(false), ms); };

  // Going back to the hook driver unmounts FlintIn before its onDone can fire, so the run state is
  // released here instead of leaving the card stuck on "Running…".
  useEffect(() => { if (!comp) setBusy(false); }, [comp]);

  /** What the component driver hands FlintIn: the same options playGeneric builds for the hook. */
  const cardOpts = {
    preset: id as SwashPreset,
    ...(c.grain ? { grain: s.grain } : {}),
    duration: s.duration,
    ...(c.origin && s.origin !== "auto" && s.origin !== "touch" ? { origin: s.origin as never } : {}),
    ...(s.field ? { field: "cascade" as const } : {}),
    ...(c.knob && c.knob.key === "n" ? { n: [s.knob as number] } : {}),
  };

  /** Generic burst with the current settings; restores the card like upstream. */
  const playGeneric = async (dir: "out" | "in", extra: { touch?: { x: number; y: number }; velocity?: { x: number; y: number } } = {}) => {
    const opts: Parameters<typeof gen.flint>[0] = { preset: id as SwashPreset, duration: s.duration, direction: dir };
    if (c.grain) opts.grain = s.grain;
    if (c.origin && s.origin !== "auto") {
      // `origin` is in element px, so a "touch" burst without a pointer falls back to the
      // engine's own center instead of a made-up point, which would land in the top-left corner.
      const pt = s.origin === "touch" ? extra.touch : s.origin;
      if (pt) opts.origin = pt as never;
    }
    if (id === "fling") opts.velocity = extra.velocity ?? FLINGS[s.fling].v;
    if (id === "stream" && dir === "out") opts.to = binRef;
    if (s.field) opts.field = "cascade";
    if (c.knob && c.knob.key === "n") opts.n = [s.knob as number];
    opts.onDone = () => {
      if (!alive.current) return;
      if (dir === "out") { setGone(true); after(Math.min(700, s.duration * 0.4)); }
    };
    if (id === "stream" && dir === "out") setTimeout(() => alive.current && setBin((n) => n + 1), s.duration * 0.62);
    await gen.flint(opts);
  };

  const run = async (dir?: "out" | "in", extra: { touch?: { x: number; y: number }; velocity?: { x: number; y: number } } = {}) => {
    if (busy) return;
    setBusy(true);
    buzz();
    // Under the component driver there is nothing to call: FlintIn reads its options on mount, so
    // the run is a fresh mount. Its onDone releases `busy`, with a timer behind it in case the
    // snapshot never makes it to a burst.
    if (comp) {
      setMountKey((k) => k + 1);
      setTimeout(() => alive.current && setBusy(false), s.duration + 600);
      return;
    }
    try {
      if (id === "morph") {
        const rev = onB;
        setGone(true);
        await m.morph({ grain: s.grain, duration: s.duration, reverse: rev });
        if (!alive.current) return;
        setOnB(!rev);
        setGone(false);
        return;
      }
      await playGeneric(dir ?? s.direction, extra);
    } finally {
      if (alive.current) setBusy(false);
    }
  };

  /* tap / touch-origin handler for the card */
  const onCardClick = (e: React.MouseEvent) => {
    if (id === "charge" || s.mode === "scrub") return;
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    void run(undefined, { touch: { x: e.clientX - r.left, y: e.clientY - r.top } });
  };

  /* fling swipe gesture */
  const swipe = useRef<{ x: number; y: number; t: number } | null>(null);
  const swipeHandlers = id === "fling" ? {
    onPointerDown: (e: React.PointerEvent) => { swipe.current = { x: e.clientX, y: e.clientY, t: performance.now() }; },
    onPointerUp: (e: React.PointerEvent) => {
      const st = swipe.current;
      swipe.current = null;
      if (!st) return;
      const dt = Math.max(40, performance.now() - st.t);
      const dx = e.clientX - st.x, dy = e.clientY - st.y;
      if (Math.hypot(dx, dy) < 24) { void run(); return; }
      void run("out", { velocity: { x: (dx / dt) * 1000, y: (dy / dt) * 1000 } });
    },
  } : {};

  /* scrub drag (classic presets, scrub mode) */
  const scrub = useRef<{ x: number; w: number } | null>(null);
  const scrubHandlers = s.mode === "scrub" ? {
    onPointerDown: (e: React.PointerEvent) => {
      scrub.current = { x: e.clientX, w: (e.currentTarget as HTMLElement).offsetWidth || 1 };
      buzz();
    },
    onPointerMove: (e: React.PointerEvent) => {
      if (!scrub.current) return;
      setDrag(Math.max(0, e.clientX - scrub.current.x));
    },
    onPointerUp: () => {
      const st = scrub.current;
      scrub.current = null;
      if (!st) return;
      if (drag > st.w / 2) {
        setDrag(0);
        void playGeneric("out");
      } else {
        setDrag(0);
      }
    },
  } : {};

  /* panel */
  const set = (k: keyof FxSettings, v: unknown) => setS((p) => {
    const n = { ...p, [k]: v };
    if (k === "direction") n.haptics = v === "out";
    if (k === "mode") {
      n.duration = durationDef(id, n);
      if (v === "scrub") n.direction = "out";
    }
    // FlintIn always plays inwards and has no pointer to sample, so the settings it ignores go
    // back to what it actually runs the moment the card is mounted through it.
    if (k === "driver" && v === "component") {
      n.direction = "in";
      if (n.origin === "touch") n.origin = "auto";
    }
    return n;
  });

  const knobSpec = c.knob;
  const hint = hintFor(id, s);

  /* One card for both drivers: the component driver only wraps it in FlintIn. */
  const card = (
    <div
      ref={attach}
      className={`demo-card${s.mode === "scrub" || id === "fling" ? " grab" : ""}`}
      role="button"
      tabIndex={0}
      aria-label={`Play ${id}`}
      style={{
        opacity: gen.flinting || gone ? 0 : 1,
        transform: drag ? `translateX(${drag}px)` : undefined,
        transition: scrub.current ? "none" : undefined,
      }}
      onClick={onCardClick}
      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); void run(); } }}
      {...(id === "charge" ? hold.pressHandlers : {})}
      {...swipeHandlers}
      {...scrubHandlers}
    >
      <CreditCard style={{ boxShadow: "none" }} />
    </div>
  );

  /* Snippets are rebuilt on every change, and the visible one is re-highlighted
     by Shiki. Deferring it keeps a slider drag on the urgent path: the number and
     the fill move every frame, the code pane catches up right after. */
  const code = useDeferredValue(fxSnippet(id, s));

  return (
    <>
      <div className="pg" data-pg={id}>
        <div className="pg-stage">
          <p className="pg-hint" aria-live="polite">{busy ? "Running…" : hint}</p>
          <div className="pg-scene">
            {id === "morph"
              ? (
                  <div className="demo-pair" role="button" tabIndex={0} aria-label={`Play ${id}`}
                    style={{ opacity: gone || busy ? 0 : 1 }}
                    onClick={() => void run()}>
                    {/* B is positioned, so it paints over A: the view that is not the current one
                        has to be faded, or the first morph jumps to B and the reverse jumps back.
                        capture() reads a root through its own opacity, so both stay snapshottable. */}
                    <div ref={attachB} className="demo-card-b" style={{ opacity: onB ? 1 : 0 }}>
                      <CreditCard variant="b" style={{ pointerEvents: "none" }} />
                    </div>
                    <div ref={attach} style={{ gridArea: "1 / 1", opacity: onB ? 0 : 1 }}>
                      <CreditCard variant="a" style={{ pointerEvents: "none" }} />
                    </div>
                  </div>
                )
              : (
                  <>
                    {comp
                      ? (
                          <FlintIn key={mountKey} {...cardOpts} onDone={() => alive.current && setBusy(false)}>
                            {card}
                          </FlintIn>
                        )
                      : card}
                    {id === "stream"
                      ? (
                          <span ref={binRef} className={`demo-bin pg-bin${busy ? " bump" : ""}`} aria-hidden="true">
                            <BinIcon count={bin} />
                          </span>
                        )
                      : null}
                  </>
                )}
          </div>
          <div className="pg-actions">
            <Chip on={!busy} disabled={busy} onClick={() => void run()}>Play</Chip>
            <Chip on={false} disabled={!c.reverse || (id === "morph" && !onB)} onClick={() => {
              if (id === "morph") { if (onB) void run(); }
              else void run(s.direction === "in" ? "out" : "in");
            }}>Reverse</Chip>
            <Chip on={false} onClick={() => {
              setS(defaultsFor(id));
              setOnB(false);
              setGone(false);
              setDrag(0);
              setBin(0);
              // Remount as well: under the component driver the reset should show the entrance again.
              setMountKey((k) => k + 1);
            }}>Reset</Chip>
          </div>
        </div>
        <aside className="panel" aria-label="Playground controls">
          {c.mode
            ? (
                <Group label={c.mode.title}>
                  {c.mode.opts.map(([v, l]) => <Chip key={v} on={s.mode === v} onClick={() => set("mode", v)}>{l}</Chip>)}
                </Group>
              )
            : null}
          {c.driver
            ? (
                <Group label="Entrance driver">
                  {(["hook", "component"] as const).map((d) => (
                    <Chip key={d} on={s.driver === d} onClick={() => set("driver", d)}>
                      {d === "hook" ? "useFlint" : "<FlintIn>"}
                    </Chip>
                  ))}
                </Group>
              )
            : null}
          {c.direction
            ? (
                <Group label="Direction">
                  {(["out", "in"] as const).map((d) => <Chip key={d} on={s.direction === d} onClick={() => set("direction", d)}>{d}</Chip>)}
                </Group>
              )
            : null}
          {c.origin
            ? (
                <Group label={id === "peel" ? "Peel from" : "Origin"}>
                  {(id === "peel" ? ["left", "right", "top", "bottom"] : ORIGINS.filter((o) => o !== "touch" || !comp)).map((o) => <Chip key={o} on={s.origin === o} onClick={() => set("origin", o)}>{o}</Chip>)}
                </Group>
              )
            : null}
          {c.fling
            ? (
                <Group label="Velocity">
                  {FLINGS.map((f, i) => <Chip key={f.label} on={s.fling === i} onClick={() => set("fling", i)}>{f.label}</Chip>)}
                </Group>
              )
            : null}
          {c.field
            ? (
                <Group label="Delay field">
                  <Chip on={!s.field} onClick={() => set("field", false)}>native</Chip>
                  <Chip on={s.field} onClick={() => set("field", true)}>cascade</Chip>
                </Group>
              )
            : null}
          {knobSpec
            ? (
                <RangeCtl label={knobSpec.title} value={s.knob as number} min={knobSpec.min} max={knobSpec.max} step={knobSpec.step}
                  text={knobSpec.fmt(s.knob as number)} onChange={(n) => set("knob", n)} />
              )
            : null}
          {c.grain
            ? <RangeCtl label="Grain" value={s.grain} min={2} max={10} step={0.5} text={`${s.grain} px`} onChange={(n) => set("grain", n)} />
            : null}
          <RangeCtl label="Duration" value={s.duration} min={400} max={4000} step={100} text={`${s.duration} ms`} onChange={(n) => set("duration", n)} />
          <SwitchCtl label="Haptics (demo)" on={s.haptics} onChange={() => set("haptics", !s.haptics)} />
        </aside>
      </div>
      <FxCode code={code} title={title} />
    </>
  );
}
