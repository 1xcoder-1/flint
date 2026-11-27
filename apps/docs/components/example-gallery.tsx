"use client";

/* The examples page: every effect's own first example, unedited. Each panel is the
   effect page's head and preview block, so the stage, its tiles, the wash, the type
   and the motion are the same objects, not a copy of them. */

import { EFFECT_GROUPS, EFFECTS } from "@/lib/effect-examples";
import { FxPreview } from "./fx/effect-variant";

export function ExampleGallery() {
  return (
    <div className="g-sections">
      {EFFECT_GROUPS.map((group) => (
        <section key={group}>
          <h2 className="section-title">{group}</h2>
          {EFFECTS.filter((e) => e.group === group).map((e) => (
            <article className="g-panel fx-view" key={e.slug}>
              <header className="head">
                <h1>{e.name}</h1>
                <p className="sub">{e.tagline}</p>
              </header>
              <FxPreview id={e.slug} />
            </article>
          ))}
        </section>
      ))}
    </div>
  );
}
