export function AlternatingSection() {
  return (
    <section className="section" id="showcase">
      <div className="paper-sheet">
        <svg
          className="alt-zigzag"
          viewBox="0 0 1000 600"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M 220 95 L 780 115 L 240 305 L 760 320 L 220 500 L 780 515"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <div className="alt-rows alt-rows--notes">
          {/* Note 1: Flint */}
          <div className="alt-row">
            <div className="alt-copy">
              <h3>Flint</h3>
              <p>One hook, 42 Canvas2D presets, zero runtime deps.</p>
            </div>
            <div className="sticky-note sticky-note--left sticky-note--one">
              <span className="sticky-pin" aria-hidden="true" />
              <div className="sticky-head">
                <span className="sticky-hand">Flint</span>
                <span className="sticky-tag sticky-tag--accent">0 deps</span>
              </div>
              <p className="sticky-body">
                Attach one <code>ref</code> and await <code>flint()</code> —
                built-in Canvas2D snapshots with zero runtime overhead.
              </p>
            </div>
          </div>

          {/* Note 2: Framer Motion */}
          <div className="alt-row alt-row--flip">
            <div className="alt-copy">
              <h3>Framer Motion</h3>
              <p>Great for DOM springs, but needs a custom canvas for particles.</p>
            </div>
            <div className="sticky-note sticky-note--right sticky-note--two">
              <span className="sticky-pin" aria-hidden="true" />
              <div className="sticky-head">
                <span className="sticky-hand">Framer Motion</span>
                <span className="sticky-tag">Runtime</span>
              </div>
              <p className="sticky-body">
                Requires <code>MotionConfig</code> + custom Canvas2D loop for
                particle effects.
              </p>
            </div>
          </div>

          {/* Note 3: GSAP */}
          <div className="alt-row">
            <div className="alt-copy">
              <h3>GSAP</h3>
              <p>Imperative timelines with manual effect cleanup.</p>
            </div>
            <div className="sticky-note sticky-note--left sticky-note--three">
              <span className="sticky-pin" aria-hidden="true" />
              <div className="sticky-head">
                <span className="sticky-hand">GSAP</span>
                <span className="sticky-tag">Core + Plugins</span>
              </div>
              <p className="sticky-body">
                Requires <code>gsap.context()</code> + manual{" "}
                <code>matchMedia</code> for reduced motion.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
