"use client";

/* The accessibility page's claim, playable: with motion on a row is grained away
   before it leaves, with motion off the row drops at once. Nothing about the
   data path changes — only the flight. */

import { useState } from "react";
import { useDissolve } from "react-flint";

const ROWS = [
  { id: 1, from: "Lina", text: "Dinner at 8? I booked the terrace." },
  { id: 2, from: "Calendar", text: "Design review moved to 4 pm." },
  { id: 3, from: "Files", text: "Old_invoice.pdf is waiting." },
];

function Row({ row, still, onGone }: { row: (typeof ROWS)[number]; still: boolean; onGone: (id: number) => void }) {
  const { ref, dissolving, dissolve } = useDissolve<HTMLButtonElement>();
  const [busy, setBusy] = useState(false);

  const clear = async () => {
    if (busy) return;
    setBusy(true);
    // Reduced motion: skip the call entirely, keep the code after it.
    if (!still) await dissolve({ preset: "dust", grain: 3, duration: 900 });
    onGone(row.id);
  };

  return (
    <button
      ref={ref}
      type="button"
      className="mo-row"
      style={{ opacity: dissolving ? 0 : 1 }}
      onClick={() => void clear()}
    >
      <span>
        <strong>{row.from}</strong> · {row.text}
      </span>
      <em>dismiss</em>
    </button>
  );
}

export function MotionDemo() {
  const [still, setStill] = useState(false);
  const [live, setLive] = useState(ROWS);

  return (
    <div className="mo">
      <div className="mo-head">
        <button
          type="button"
          className="mo-switch"
          role="switch"
          aria-checked={still}
          onClick={() => setStill((v) => !v)}
        >
          <span className={`mo-track${still ? " on" : ""}`}>
            <span className="mo-knob" />
          </span>
          Reduced motion
        </button>
        <button
          type="button"
          className="btn btn-sm"
          onClick={() => setLive(ROWS)}
        >
          Reset rows
        </button>
      </div>
      {live.length
        ? live.map((row) => (
            <Row key={row.id} row={row} still={still} onGone={(id) => setLive((l) => l.filter((r) => r.id !== id))} />
          ))
        : <p className="mo-empty">All rows dismissed. Reset them to try the other path.</p>}
    </div>
  );
}
