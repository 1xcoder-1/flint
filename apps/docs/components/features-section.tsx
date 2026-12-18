"use client";

import { useEffect, useRef, useState } from "react";

interface FeaturePillar {
  number: string;
  title: string;
  description: string;
}

const FEATURES: FeaturePillar[] = [
  {
    number: "01",
    title: "Ref-only control",
    description:
      "Attach one ref and await flint(). Your component state stays yours — Flint never wraps or owns your DOM tree.",
  },
  {
    number: "02",
    title: "42 tuned presets",
    description:
      "Every preset ships with tuned physics, grain size, and easing. Unused presets tree-shake completely out of your bundle.",
  },
  {
    number: "03",
    title: "Zero dependencies",
    description:
      "Built purely on Canvas2D and standard browser APIs. No animation runtime, no WebGL context limits, no version lock-in.",
  },
  {
    number: "06",
    title: "Snapshot & composite",
    description:
      "Captures an accurate visual snapshot of any element, animates its pixels across the canvas, and cleans up on resolve.",
  },
  {
    number: "05",
    title: "SSR & hydration safe",
    description:
      "Never touches window or document at import time. Server markup and client hydration match in Next.js and Remix.",
  },
  {
    number: "04",
    title: "Reduced-motion aware",
    description:
      "Detects prefers-reduced-motion live without a reload, skipping particle frames and settling cleanly.",
  },
];

/* 11 deterministic steps:
   0: card 01 | 1: edge 01->02 | 2: card 02 | 3: edge 02->03 | 4: card 03
   5: edge 03->04 | 6: card 04 | 7: edge 04->05 | 8: card 05 | 9: edge 05->06 | 10: card 06 */
const STEP_TO_CARD = [0, -1, 1, -1, 2, -1, 5, -1, 4, -1, 3];
const STEP_TO_EDGE = [-1, 0, -1, 1, -1, 2, -1, 4, -1, 3, -1];

export function FeaturesSection() {
  const [step, setStep] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    let id: number | undefined;
    const start = () => {
      if (id !== undefined) return;
      id = window.setInterval(() => {
        setStep((s) => (s + 1) % 11);
      }, 1250); // keep in sync with --fx-dur in globals.css (.stamped-grid)
    };
    const stop = () => {
      if (id === undefined) return;
      window.clearInterval(id);
      id = undefined;
    };
    /* The card glow repaints heavy drop-shadow filters. Only run the cycle
       while the section is near the viewport so other sections stay smooth. */
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) start();
          else stop();
        }
      },
      { rootMargin: "160px 0px" },
    );
    io.observe(node);
    return () => {
      stop();
      io.disconnect();
    };
  }, []);

  const activeCard = STEP_TO_CARD[step];
  const activeEdge = STEP_TO_EDGE[step];

  return (
    <section className="section" id="features" ref={sectionRef}>
      <div className="section-head">
        <h2>Built for real interfaces.</h2>
        <p>
          Six primitives that make Canvas2D particle transitions feel native to
          React — zero runtime bloat, full accessibility.
        </p>
      </div>

      <div className="stamped-grid">
        {FEATURES.map((feature, idx) => (
          <article
            key={feature.number}
            className="stamped-card"
            data-lit={activeCard === idx ? "true" : "false"}
            data-edge={activeEdge === idx ? "true" : "false"}
          >
            <div className="stamped-card-paper">
              <span className="stamped-number" aria-hidden="true">
                {feature.number}
              </span>
              <h3 className="stamped-title">{feature.title}</h3>
              <p className="stamped-desc">{feature.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
