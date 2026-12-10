"use client";

import { useEffect, useRef, useState } from "react";
import { useFlint, useFlintMorph, type SwashOrigin, type SwashPreset } from "@flintt/react-flint";
import {
  STAGE_HINTS, defaultsFor, fxFullSnippet, fxPrompt, fxSnippet,
} from "@/lib/fx-data";
import type { EffectExample } from "@/lib/effect-examples";
import { copyText } from "@/components/clipboard";
import {
  CopyIcon, CreditCard, DoIcon, DontIcon, FxCode, FxCmd, HeadGlyph,
} from "./fx-kit";
import { FxPlayground } from "./fx-playground";

/* ---------- the two buttons the upstream toolbar opens ---------- */

function CopyPromptBtn({ effect }: { effect: EffectExample }) {
  const [done, setDone] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  return (
    <button
      type="button"
      className={`btn${done ? " done" : ""}`}
      onClick={() => {
        setDone(true);
        if (timer.current) clearTimeout(timer.current);
        timer.current = setTimeout(() => setDone(false), 900);
        void copyText(
          fxPrompt(effect.slug, effect.name, effect.tagline, fxFullSnippet(effect.slug, defaultsFor(effect.slug))),
        );
      }}
    >
      <CopyIcon />
      {done ? "Copied" : "Copy prompt"}
    </button>
  );
}

/* ---------- the mini stage under the toolbar ----------
   One example across every effect: a credit card. No tiles, no replay control — tap the
   card and the burst runs; the card is back the moment the grains land. */

function VariantStage({ id }: { id: string }) {
  const gen = useFlint<HTMLDivElement>();
  const pair = useFlintMorph();
  const s = defaultsFor(id);
  const [busy, setBusy] = useState(false);
  const [onB, setOnB] = useState(false);

  const play = (e?: React.MouseEvent<HTMLDivElement>) => {
    if (gen.flinting || busy) return;
    // Effects whose origin is the impact point break where the pointer landed; the rest take
    // whatever edge the defaults picked (confetti fires from the bottom).
    const r = e?.currentTarget.getBoundingClientRect();
    const origin: SwashOrigin | undefined = s.origin === "touch" && r && e
      ? { x: e.clientX - r.left, y: e.clientY - r.top }
      : s.origin !== "auto" && s.origin !== "touch" ? (s.origin as SwashOrigin) : undefined;
    void gen.flint({ preset: id as SwashPreset, grain: s.grain, duration: s.duration, origin });
  };

  // Morph is a custom variant: it needs two views, so the stage swaps a pair instead of bursting.
  const morph = () => {
    if (busy) return;
    setBusy(true);
    void pair.morph({ grain: 4, duration: 1100, reverse: onB }).then(() => {
      setOnB((v) => !v);
      setBusy(false);
    });
  };

  const running = busy || gen.flinting;

  return (
    <section className="stage" id="main-stage">
      <div className="stage-slot">
        {id === "morph"
          ? (
              <div
                className="demo-pair"
                role="button"
                tabIndex={0}
                aria-label={`Play ${id}`}
                onClick={morph}
                /* The grains carry the view, so the real pair goes away for the flight. capture()
                   reads each ref through its own subtree, so this fade does not blank a snapshot. */
                style={{ opacity: busy ? 0 : 1 }}
                onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); morph(); } }}
              >
                <div ref={pair.refA} style={{ gridArea: "1 / 1", ...pair.styleA, opacity: onB ? 0 : 1 }}>
                  <CreditCard variant="a" style={{ pointerEvents: "none" }} />
                </div>
                <div ref={pair.refB} style={{ gridArea: "1 / 1", ...pair.styleB, opacity: onB ? 1 : 0 }}>
                  <CreditCard variant="b" style={{ pointerEvents: "none" }} />
                </div>
              </div>
            )
          : (
              <div
                ref={gen.ref}
                role="button"
                tabIndex={0}
                aria-label={`Play ${id}`}
                onClick={(e) => play(e)}
                onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); play(); } }}
                style={{ opacity: gen.flinting ? 0 : 1 }}
              >
                <CreditCard style={{ pointerEvents: "none" }} />
              </div>
            )}
      </div>
      <p className="stage-hint" aria-live="polite">
        {running ? "Playing…" : STAGE_HINTS[id]}
      </p>
    </section>
  );
}


export function FxPreview({ id }: { id: string }) {
  return <VariantStage id={id} />;
}

/* ---------- install panel (upstream installPanel, web edition) ---------- */

const PEERS: [string, string, string][] = [
  ["react", "19", "the only runtime dependency"],
  ["react-dom", "19", "rendering, already in your app"],
];

function InstallPanel({ title, id }: { title: string; id: string }) {
  return (
    <>
      <p className="dc-text">Install the package and its peers. {title} needs nothing more than that.</p>
      <FxCmd command="pnpm add @flintt/react-flint" />
      <div className="dc-table-wrap">
        <table className="dc-table">
          <thead><tr><th>Peer</th><th>Tested</th><th>Used for</th></tr></thead>
          <tbody>
            {PEERS.map(([p, ver, u]) => (
              <tr key={p}><td><code>{p}</code></td><td>{ver}</td><td>{u}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="dc-note">
        No provider and no Babel plugin: <code>useFlint</code> draws its grains in a fixed overlay
        it appends once, and the overlay ignores pointer events.
      </p>
      <h2 className="section-title">First burst</h2>
      <p className="dc-text">Grab a ref on anything, call flint, keep the promise as your source of truth.</p>
      <FxCode code={fxSnippet(id, defaultsFor(id))} title="App.tsx" />
    </>
  );
}

/* ---------- the whole variant page (upstream variantPage) ---------- */

export function EffectVariant({ effect }: { effect: EffectExample }) {
  const [tab, setTab] = useState<"preview" | "install">("preview");
  const id = effect.slug;

  return (
    <div className="fx-view">
      <header className="head">
        <h1>
          <span className="head-icon"><HeadGlyph id={id} size={20} /></span>
          {effect.name}
        </h1>
        <p className="sub">{effect.tagline}</p>
      </header>

      <div className="toolbar">
        <div className="seg" role="tablist" aria-label="Page view">
          {(["preview", "install"] as const).map((name) => (
            <button
              key={name}
              type="button"
              role="tab"
              id={`tab-${name}`}
              aria-controls={`panel-${name}`}
              aria-selected={tab === name}
              /* Roving tabindex: one stop for the tablist, arrows move within it. */
              tabIndex={tab === name ? 0 : -1}
              className={`seg-btn${tab === name ? " on" : ""}`}
              onClick={() => setTab(name)}
              onKeyDown={(e) => {
                if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
                e.preventDefault();
                const next = name === "preview" ? "install" : "preview";
                setTab(next);
                requestAnimationFrame(() => document.getElementById(`tab-${next}`)?.focus());
              }}
            >
              {name === "preview" ? "Preview" : "Install"}
            </button>
          ))}
        </div>
        <div className="toolbar-right">
          <CopyPromptBtn effect={effect} />
        </div>
      </div>

      {tab === "preview"
        ? (
            <div role="tabpanel" id="panel-preview" aria-labelledby="tab-preview">
              <FxPreview id={id} />
              <h2 className="section-title" id="playground">Playground</h2>
              <FxPlayground id={id} title={effect.name} />
              <h2 className="section-title">Options</h2>
              <div className="dc-table-wrap">
                <table className="dc-table opt-table">
                  <thead><tr><th>Option</th><th>Type</th><th>Default</th><th>Description</th></tr></thead>
                  <tbody>
                    {effect.options.map((o) => (
                      <tr key={o.name}>
                        <td><code>{o.name.replace(/`/g, "")}</code></td>
                        <td><code className="opt-type">{o.type.replace(/`/g, "")}</code></td>
                        <td><code>{o.def.replace(/`/g, "")}</code></td>
                        <td>{o.desc}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <h2 className="section-title">Best practices</h2>
              <ul className="bp">
                {effect.practices.map((p, i) => (
                  <li className={`bp-${p.kind}`} key={i}>
                    <span className="bp-icon" aria-label={p.kind === "do" ? "Do" : "Don't"}>{p.kind === "do" ? <DoIcon /> : <DontIcon />}</span>
                    <span>{p.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          )
        : (
            <div role="tabpanel" id="panel-install" aria-labelledby="tab-install">
              <InstallPanel title={effect.name} id={id} />
            </div>
          )}
    </div>
  );
}
