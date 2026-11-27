"use client";

/* One card per grain effect, grouped exactly like the effect pages:
   Exits, Entrances, Gestures, Special, Casual. Each card is the effect's own
   main example, a live view that runs the variant when you tap it — no code
   panel, the snippet lives on the effect page. */

import { useState } from "react";
import {
  useDissolve, useDissolveMorph, type SwashOrigin, type SwashPreset,
} from "react-flint";
import { EFFECT_GROUPS, EFFECTS, type EffectExample } from "@/lib/effect-examples";
import { FX_COPY, STAGE_HINTS, defaultsFor } from "@/lib/fx-data";
import { HeadGlyph, NCard } from "./fx/fx-kit";

/** The stage hints describe the card on an effect page; a card in a grid is tapped. */
const HINTS: Record<string, string> = {
  charge: "Tap to charge",
  peel: "Tap to peel",
  fling: "Tap to fling",
  snap: "Tap the edge",
  iris: "Tap to close",
  ripple: "Tap to ripple",
};

function GalleryCard({ effect }: { effect: EffectExample }) {
  const id = effect.slug;
  const s = defaultsFor(id);
  const gen = useDissolve<HTMLDivElement>();
  const pair = useDissolveMorph();
  const [busy, setBusy] = useState(false);
  const [onB, setOnB] = useState(false);

  const play = (e: React.MouseEvent<HTMLElement> | React.KeyboardEvent<HTMLElement>) => {
    if (busy || gen.dissolving) return;
    if (id === "morph") {
      setBusy(true);
      void pair.morph({ grain: s.grain, duration: s.duration, reverse: onB }).then(() => {
        setOnB((v) => !v);
        setBusy(false);
      });
      return;
    }
    // Point-based variants break where the pointer landed; the rest take their own edge.
    const r = (e.currentTarget as HTMLElement).querySelector(".ncard")?.getBoundingClientRect();
    const point = "clientX" in e ? { x: e.clientX - (r?.left ?? 0), y: e.clientY - (r?.top ?? 0) } : null;
    const origin: SwashOrigin | undefined = s.origin === "touch" && point
      ? point
      : s.origin !== "auto" && s.origin !== "touch" ? (s.origin as SwashOrigin) : undefined;
    // Peel reads its corner anchor and the pull point out of `n`, so a plain origin is not enough.
    const n = id === "peel" && r ? [0, r.width / 2, r.height / 2] : undefined;
    void gen.dissolve({ preset: id as SwashPreset, grain: s.grain, duration: s.duration, origin, n });
  };

  const hint = HINTS[id] ?? STAGE_HINTS[id] ?? "Tap to play";

  return (
    <article
      className="g-card"
      role="button"
      tabIndex={0}
      aria-label={`Play ${effect.name}`}
      onClick={play}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          play(e);
        }
      }}
    >
      <div className="g-head">
        <span className="g-glyph"><HeadGlyph id={id} size={15} /></span>
        <span className="g-name">{effect.name}</span>
      </div>
      <div className="g-body">
        {id === "morph" ? (
          <div className="demo-pair" style={{ width: "fit-content" }}>
            <div ref={pair.refA} style={{ ...pair.styleA, opacity: busy ? 0 : onB ? 0 : 1 }}>
              <NCard card={FX_COPY.morph} sm />
            </div>
            <div ref={pair.refB} style={{ ...pair.styleB, opacity: busy ? 0 : onB ? 1 : 0 }}>
              <NCard card={FX_COPY.morphB} sm />
            </div>
          </div>
        ) : (
          <div ref={gen.ref} className="g-demo" style={{ opacity: gen.dissolving ? 0 : 1 }}>
            <NCard card={FX_COPY[id]} sm />
          </div>
        )}
      </div>
      <p className="g-hint">{hint}</p>
    </article>
  );
}

export function ExampleGallery() {
  return (
    <div className="g-sections">
      {EFFECT_GROUPS.map((group) => (
        <section key={group}>
          <h2 className="section-title">{group}</h2>
          <div className="g-grid">
            {EFFECTS.filter((e) => e.group === group).map((e) => (
              <GalleryCard key={e.slug} effect={e} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
