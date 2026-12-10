"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { EFFECT_GROUPS, EFFECTS } from "@/lib/effect-examples";

type Group = { title: string; links: { href: string; label: string }[]; count?: number };

/* The one truth for the rail is lib/effect-examples: the Effects groups below are
   derived from the registry, in its order, so a new effect can never exist here
   and be missing there. Getting-started and Explore stay hand-written. */
const GROUPS: Group[] = [
  {
    title: "Getting started",
    links: [
      { href: "/docs/quickstart", label: "Quickstart" },
      { href: "/docs/accessibility", label: "Accessibility" },
    ],
  },
  {
    title: "Explore",
    links: [{ href: "/docs/examples", label: "Examples" }],
  },
  ...EFFECT_GROUPS.map((title) => ({
    title,
    links: EFFECTS.filter((e) => e.group === title).map((e) => ({
      href: `/docs/effects/${e.slug}`,
      label: e.name,
    })),
  })),
];

/** The docs rail: hairline groups, index numbers, one accent rail on the open page. */
export function DocsSidebar() {
  const pathname = usePathname();
  const rail = useRef<HTMLElement | null>(null);
  const active = useRef<HTMLAnchorElement | null>(null);

  // The rail scrolls inside its own fixed height without showing a bar, so the open page is
  // brought into view by hand instead of on the whole document.
  useEffect(() => {
    const el = active.current, box = rail.current;
    if (!el || !box) return;
    const r = el.getBoundingClientRect(), b = box.getBoundingClientRect();
    if (r.top < b.top + 12) box.scrollTop += r.top - b.top - 64;
    else if (r.bottom > b.bottom - 12) box.scrollTop += r.bottom - b.bottom + 64;
    // Narrow screens turn the rail into a sideways strip; same idea, other axis.
    if (r.left < b.left + 12) box.scrollLeft += r.left - b.left - 64;
    else if (r.right > b.right - 12) box.scrollLeft += r.right - b.right + 64;
  }, [pathname]);

  return (
    <aside className="sidebar" aria-label="Docs" ref={rail}>
      {GROUPS.map((g) => (
        <nav className="sidebar-group" key={g.title} aria-label={g.title}>
          <h4>
            {g.title}
            {g.count ? <span className="sb-count">{g.count}</span> : null}
          </h4>
          {g.links.map((l, i) => {
            const on = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                ref={on ? active : undefined}
                className={`sb-link${on ? " on" : ""}`}
                aria-current={on ? "page" : undefined}
              >
                <span className="sb-idx" aria-hidden>{String(i + 1).padStart(2, "0")}</span>
                <span className="sb-label">{l.label}</span>
              </Link>
            );
          })}
        </nav>
      ))}
    </aside>
  );
}
