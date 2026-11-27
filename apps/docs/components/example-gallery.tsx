"use client";

/* The examples page: each effect's own first example — the stage — under the effect's
   name, inside the same `.fx-view` card the effect pages are built from, so the wash,
   the surface, the type and the motion are the page's own objects and not a restyle. */

import { EFFECTS } from "@/lib/effect-examples";
import { FxPreview } from "./fx/effect-variant";

export function ExampleGallery() {
  return (
    <div className="fx-view">
      {EFFECTS.map((e) => (
        <article className="g-item" key={e.slug}>
          <header className="head">
            <h1>{e.name}</h1>
            <p className="sub">{e.tagline}</p>
          </header>
          <FxPreview id={e.slug} tiles={false} />
        </article>
      ))}
    </div>
  );
}
