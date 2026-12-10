"use client";

import { DirectionSelect, Word } from "./direction-select";

/** The hero headline + subline as selectable "layers", exactly like
 * Aceternity's Direction Aware Selection. Kept in one client tree so the
 * selection context reaches every Word. */
export function HeroCopy() {
  return (
    <div className="hero-copy">
      <h1>
        <DirectionSelect>
          <Word>Turn</Word> <Word>any</Word> <Word>element</Word>{" "}
          <Word>into</Word> <Word>particles.</Word>
        </DirectionSelect>
      </h1>
      <p className="sub">
        42 canvas dissolve presets for React, with no dependencies.
      </p>
    </div>
  );
}
