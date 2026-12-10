"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { EFFECTS } from "@/lib/effect-examples";

/** Reading order of the docs, used for the footer Prev / Next cards. */
const ORDER = [
  { href: "/docs/quickstart", title: "Quickstart" },
  { href: "/docs/accessibility", title: "Accessibility" },
  { href: "/docs/migration", title: "Migration" },
  { href: "/docs/examples", title: "Examples" },
  ...EFFECTS.map((e) => ({ href: `/docs/effects/${e.slug}`, title: e.name })),
];

/** The arrow is the only mark in the tile: direction, then the target by name. */
function Arrow({ dir }: { dir: "l" | "r" }) {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path
        d={dir === "l" ? "M10.5 3.25 5.75 8l4.75 4.75" : "M5.5 3.25 10.25 8 5.5 12.75"}
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

type Page = { href: string; title: string };

function Card({ page, dir }: { page: Page; dir: "prev" | "next" }) {
  return (
    <Link
      className={`pager-card is-${dir}`}
      href={page.href}
      rel={dir === "prev" ? "prev" : "next"}
    >
      <span className="pager-arrow"><Arrow dir={dir === "prev" ? "l" : "r"} /></span>
      <span className="pager-copy">
        <span className="pager-dir">{dir === "prev" ? "Previous" : "Next"}</span>
        <span className="pager-title">{page.title}</span>
      </span>
    </Link>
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
      {prev ? <Card page={prev} dir="prev" /> : null}
      {next ? <Card page={next} dir="next" /> : null}
    </nav>
  );
}
