"use client";

import { DirectionSelect, Word } from "./direction-select";

const FAQ = [
  {
    n: "01",
    q: "Does Flint work with Next.js, Remix, and Vite?",
    a: "Yes. It is a React 18+ package with a client boundary. Any React framework that can render a client component can use it. This docs site runs on Next.js App Router.",
  },
  {
    n: "02",
    q: "Why no animation-library dependency?",
    a: "The grain engine is implemented with Canvas2D and browser APIs. Keeping the dependency surface at React means there is no extra animation runtime in your bundle or upgrade cycle.",
  },
  {
    n: "03",
    q: "What happens with prefers-reduced-motion?",
    a: "The effect skips the grain animation and moves to the final state immediately. If the user changes the OS setting while the page is open, Flint picks it up without a reload.",
  },
  {
    n: "04",
    q: "Is it SSR-safe?",
    a: "Yes. The module does not touch window or document at import time. The server renders normal markup, hydration matches, and the animation starts only from a client interaction or effect.",
  },
  {
    n: "05",
    q: "How do I run an effect?",
    a: "Attach the ref from useFlint to an element, then call flint() with a preset. You can await the returned Promise to know when the animation has finished.",
  },
];

export function FaqSection() {
  return (
    <section className="section section--tight faq faq-stamped" id="faq">
      <div className="section-head">
        <h2>
          <DirectionSelect>
            <Word>Questions</Word>
          </DirectionSelect>
        </h2>
      </div>
      <div className="faq-stamp-list">
        {FAQ.map((item) => (
          <details className="faq-stamp" key={item.n}>
            <summary>
              <span className="faq-stamp-n" aria-hidden="true">
                {item.n}
              </span>
              <span className="faq-q">
                <DirectionSelect>
                  {item.q.split(" ").map((w, i) => (
                    <Word key={i}>
                      {w}
                      {i < item.q.split(" ").length - 1 ? "\u00A0" : ""}
                    </Word>
                  ))}
                </DirectionSelect>
              </span>
              <span className="faq-plus" aria-hidden />
            </summary>
            <div className="faq-body">
              <p className="answer">{item.a}</p>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
