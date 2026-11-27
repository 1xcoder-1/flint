"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { EFFECTS } from "@/lib/effect-examples";
import { HeadGlyph } from "./fx/fx-kit";

/** Reading order of the docs, used for the footer Prev / Next cards. */
const ORDER = [
  { href: "/docs/quickstart", title: "Quickstart" },
  { href: "/docs/accessibility", title: "Accessibility" },
  { href: "/docs/examples", title: "Examples" },
  ...EFFECTS.map((e) => ({ href: `/docs/effects/${e.slug}`, title: e.name })),
];

/** The glyph an effect page would show, if the target is one. */
function glyphFor(href: string) {
  const slug = href.match(/^\/docs\/effects\/(.+)$/)?.[1];
  return slug ? <HeadGlyph id={slug} size={16} /> : null;
}

function Chevron({ dir }: { dir: "l" | "r" }) {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path
        d={dir === "l" ? "M10 3.5 5.5 8 10 12.5" : "M6 3.5 10.5 8 6 12.5"}
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Two cards at the foot of every docs page: where you came from and where
 * you go next. Renders nothing on pages outside the reading order.
 */
export function DocsPager() {
  const path = usePathname();
  const i = ORDER.findIndex((p) => path === p.href);
  if (i === -1) return null;
  const prev = i > 0 ? ORDER[i - 1] : null;
  const next = i < ORDER.length - 1 ? ORDER[i + 1] : null;
  if (!prev && !next) return null;

  return (
    <nav className="docs-pager" aria-label="Documentation pages">
      {prev ? (
        <Link className="pager-card is-prev" href={prev.href}>
          <span className="pager-arrow"><Chevron dir="l" /></span>
          <span className="pager-copy">
            <span className="pager-dir">Previous</span>
            <span className="pager-title">
              {glyphFor(prev.href) ? <span className="pager-glyph">{glyphFor(prev.href)}</span> : null}
              {prev.title}
            </span>
          </span>
        </Link>
      ) : (
        <span aria-hidden />
      )}
      {next ? (
        <Link className="pager-card is-next" href={next.href}>
          <span className="pager-copy">
            <span className="pager-dir">Next</span>
            <span className="pager-title">
              {glyphFor(next.href) ? <span className="pager-glyph">{glyphFor(next.href)}</span> : null}
              {next.title}
            </span>
          </span>
          <span className="pager-arrow"><Chevron dir="r" /></span>
        </Link>
      ) : (
        <span aria-hidden />
      )}
    </nav>
  );
}
