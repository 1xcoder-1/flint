"use client";

/* A live bench for the quickstart: pick a preset, tap the card, watch the same
   three lines do the work the page is describing. */

import { useState } from "react";
import { useDissolve, type SwashPreset } from "react-flint";
import { FX_COPY } from "@/lib/fx-data";
import { NCard } from "./fx-kit";

const PRESETS: { id: SwashPreset; label: string }[] = [
  { id: "dust", label: "dust" },
  { id: "crumble", label: "crumble" },
  { id: "confetti", label: "confetti" },
  { id: "gather", label: "gather" },
];

export function FxTry() {
  const { ref, dissolving, dissolve } = useDissolve<HTMLDivElement>();
  const [preset, setPreset] = useState<SwashPreset>("dust");
  const [busy, setBusy] = useState(false);

  const run = async () => {
    if (busy) return;
    setBusy(true);
    try {
      await dissolve({ preset, grain: 3, duration: 1400 });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="try">
      <div className="try-stage">
        <div ref={ref} style={{ opacity: dissolving ? 0 : 1, cursor: "pointer" }} onClick={() => void run()}>
          <NCard card={FX_COPY[preset in FX_COPY ? preset : "dust"]} sm />
        </div>
      </div>
      <div className="try-bar">
        <button type="button" className="btn btn-sm btn-accent" disabled={busy} onClick={() => void run()}>
          {busy ? "Running…" : "Run it"}
        </button>
        <span className="try-note">preset</span>
        {PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            className={`try-chip${preset === p.id ? " on" : ""}`}
            aria-pressed={preset === p.id}
            onClick={() => setPreset(p.id)}
          >
            {p.label}
          </button>
        ))}
      </div>
    </div>
  );
}
