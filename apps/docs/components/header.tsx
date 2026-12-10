"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { LogoMark } from "@/components/logo-mark";
import { IconGitHub } from "@/components/brand-icons";
import { PromptButton } from "@/components/prompt-button";
import { DirectionSelect, Word } from "@/components/direction-select";

/* Two rows in one bar: on the home page the links are the page's sections and
   the bar says which one you are reading; everywhere else they are the
   product's pages and the bar says where you are. */
const HOME_LINKS = [
  { id: "install", label: "Install" },
  { id: "features", label: "Features" },
  { id: "effects", label: "Effects" },
  { id: "faq", label: "FAQ" },
];

const PAGE_LINKS = [
  { href: "/docs/examples", label: "Examples" },
  { href: "/docs/accessibility", label: "Accessibility" },
  { href: "/docs/quickstart", label: "Docs" },
];

/** The link that owns the current page. Exact match wins; otherwise the
 *  longest matching prefix (so /docs/effects/dust still marks "Effects"). */
function isCurrent(pathname: string, href: string) {
  if (pathname === href) return true;
  return pathname.startsWith(`${href}/`);
}

/**
 * Scroll spy: the section crossing the middle band of the window is the one
 * being read. An IntersectionObserver with a root margin leaves a thin band
 * across the middle, so there is no scroll handler and no per-frame work.
 */
function useScrollSpy(ids: string[], enabled: boolean) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (!enabled) {
      /* Off the home page there are no sections to track; drop the stale
         answer so returning home never re-parks the frame before the
         observer has measured the new page. */
      setActive(null);
      return;
    }
    const nodes = ids
      .map((id) => document.getElementById(id))
      .filter((n): n is HTMLElement => Boolean(n));
    if (!nodes.length) return;

    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        const first = ids.find((id) => visible.has(id));
        setActive(first ?? null);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [ids, enabled]);

  return active;
}

export function Header() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement | null>(null);
  const toggleRef = useRef<HTMLButtonElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const firstLinkRef = useRef<HTMLAnchorElement | null>(null);

  const home = onHome ? HOME_LINKS : [];
  const page = onHome ? [] : PAGE_LINKS;
  const ids = useRef(home.map((l) => l.id));
  const activeSection = useScrollSpy(ids.current, onHome);

  /* The bar earns a rule once the page moves: at the top it floats on the
     sheet, scrolled it separates from the content under it. */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* A route change closes the sheet — otherwise it hangs over the new page. */
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  /* Escape closes and returns focus to the control that opened it. */
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onDown = (e: PointerEvent) => {
      if (!panelRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    /* Focus moves into the sheet so the keyboard lands where the eye does. */
    const raf = requestAnimationFrame(() => firstLinkRef.current?.focus());
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  return (
    <header
      className="header"
      data-scrolled={scrolled ? "true" : "false"}
    >
      <div className="wrap-wide header-inner">
        <Link href="/" className="logo" onClick={() => setOpen(false)}>
          <DirectionSelect className="ds-logo">
            <span className="logo-mark">
              <Word id="logo-mark"><LogoMark size={20} /></Word>
            </span>
            <span className="logo-wordmark">
              <Word id="logo-word">Flint</Word>
            </span>
          </DirectionSelect>
        </Link>

        <nav className="nav" aria-label="Main navigation" ref={navRef}>
          <DirectionSelect
            className="ds-nav"
            activeId={
              onHome
                ? activeSection ?? undefined
                : page.find((l) => isCurrent(pathname, l.href))?.href
            }
          >
            {home.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="nav-link"
                aria-current={activeSection === link.id ? "page" : undefined}
              >
                <Word id={link.id} active={activeSection === link.id}>
                  {link.label}
                </Word>
              </a>
            ))}

            {page.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="nav-link"
                aria-current={isCurrent(pathname, link.href) ? "page" : undefined}
              >
                <Word id={link.href} active={isCurrent(pathname, link.href)}>
                  {link.label}
                </Word>
              </Link>
            ))}
          </DirectionSelect>
        </nav>

        <div className="header-right">
          <div className="header-actions">
            <PromptButton
              href="https://github.com/1xcoder-1/flint"
              external
              ariaLabel="GitHub repository"
              className="nav-btn nav-github-btn"
            >
              <IconGitHub size={16} />
            </PromptButton>

            <PromptButton
              href="/docs/quickstart"
              className="nav-btn nav-cta-btn"
            >
              Get started
              <svg
                width="11"
                height="11"
                viewBox="0 0 12 12"
                aria-hidden="true"
              >
                <path
                  d="M2.5 6h7M6.5 3l3 3-3 3"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </PromptButton>
          </div>

          <button
            ref={toggleRef}
            type="button"
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="nav-toggle-bars" aria-hidden="true">
              <span />
              <span />
            </span>
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        ref={panelRef}
        className="mobile-nav"
        data-open={open ? "true" : "false"}
        hidden={!open}
      >
        <nav className="mobile-nav-list" aria-label="Mobile navigation">
          {home.map((link, i) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              ref={i === 0 ? firstLinkRef : undefined}
              className="mobile-nav-link"
              aria-current={activeSection === link.id ? "page" : undefined}
            >
              {link.label}
            </a>
          ))}
          {page.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              ref={i === 0 ? firstLinkRef : undefined}
              className="mobile-nav-link"
              aria-current={isCurrent(pathname, link.href) ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
          {/* On the home page the bar lists sections, so the product's pages
              live in the sheet too — the phone menu never strands a reader. */}
          {onHome && (
            <>
              <span className="mobile-nav-sep">Docs</span>
              {PAGE_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="mobile-nav-link"
                  aria-current={isCurrent(pathname, link.href) ? "page" : undefined}
                >
                  {link.label}
                </Link>
              ))}
            </>
          )}
          <Link href="/docs/quickstart" className="mobile-nav-cta">
            Get started
          </Link>
        </nav>
      </div>
    </header>
  );
}
