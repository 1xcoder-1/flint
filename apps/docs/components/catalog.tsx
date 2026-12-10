import Link from "next/link";
import { EFFECT_GROUPS, EFFECTS } from "@/lib/effect-examples";

export function Catalog() {
  return (
    <div className="paper-sheet">
      <div className="paper-bento">
      {EFFECT_GROUPS.map((group) => {
        const items = EFFECTS.filter((e) => e.group === group);
        return (
          <article key={group} className="paper-bento-card">
            <div className="paper-bento-head">
              <h3 className="paper-bento-title">{group}</h3>
              <span className="paper-bento-count">{items.length}</span>
            </div>

            <div className="paper-bento-chips">
              {items.map((item) => (
                <Link
                  key={item.slug}
                  href={`/docs/effects/${item.slug}`}
                  className="paper-chip"
                  title={item.tagline}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </article>
        );
      })}
      </div>
    </div>
  );
}
