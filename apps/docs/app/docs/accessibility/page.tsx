import { FxCode } from "@/components/fx/fx-kit";
import { MotionDemo } from "@/components/fx/motion-demo";

export const metadata = { title: "Accessibility" };

const ROWS = [
  ["Grain flights (all 16)", "Particle flight is skipped and the promise resolves at once — the element arrives in its final state."],
  ["Exits (dust, sand, ember…)", "The code after the await still runs, so the removal, archive or dismiss happens."],
  ["Entrances (gather, rain, print)", "DissolveIn mounts its child already assembled: no coarse-to-fine pass, no stagger."],
  ["Gestures (snap, fling, charge)", "The gesture still commits — hold-to-charge fires onCommit on release, it just never builds grain."],
  ["Morph", "Both views swap instantly; the cross-fade is dropped."],
  ["Peel", "A pass over the threshold still commits and calls onCommit — the sticker disappears instead of flying."],
];

export default function AccessibilityPage() {
  return (
    <div className="fx-view">
      <header className="head">
        <h1>Accessibility</h1>
        <p className="sub">
          Motion is decoration, the state change is the contract. Every effect is
          built so that turning the animation off never removes information or
          function.
        </p>
      </header>

      <h2 className="section-title">Reduced motion is a render mode</h2>
      <p className="dc-text">
        The engine reads <code>prefers-reduced-motion</code> through a live{" "}
        <code>matchMedia</code> subscription. Toggling the OS setting mid-page
        switches every effect to its static path without a reload, and switching
        back resumes the animated one. Flip the switch and dismiss a row:
      </p>

      <MotionDemo />

      <p className="dc-note">
        Because <code>dissolve()</code> resolves immediately on that path, the
        state update you keep after the <code>await</code> always runs. The
        effect is optional, your logic is not.
      </p>

      <h2 className="section-title">What changes, per effect</h2>
      <div className="dc-table-wrap">
        <table className="dc-table">
          <thead><tr><th>Effect</th><th>Reduced-motion behaviour</th></tr></thead>
          <tbody>
            {ROWS.map(([name, behaviour]) => (
              <tr key={name}><td>{name}</td><td>{behaviour}</td></tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="section-title">The element stays in the DOM</h2>
      <p className="dc-text">
        Grain is painted on a canvas over real elements, it never replaces them.
        Text, labels and values stay plain DOM while the effect runs, so screen
        readers, crawlers, find-in-page and copy-paste all get the real thing.
      </p>
      <div className="cards">
        <div>
          <b>Canvas over DOM</b>
          <span>The original hides with <code>opacity: dissolving ? 0 : 1</code> and stays until your own update removes it.</span>
        </div>
        <div>
          <b>Always a plain path</b>
          <span>Whatever <code>useDissolvePeel</code> or <code>useDissolveHold</code> commits to, a click can commit to too.</span>
        </div>
        <div>
          <b>Haptics are optional</b>
          <span>They fire only where the browser supports them, and never on the reduced-motion path.</span>
        </div>
      </div>

      <h2 className="section-title">Hydration and focus</h2>
      <p className="dc-text">
        The server writes the markup the client starts from, nothing touches the
        DOM at import, so hydration never corrects itself and nothing flashes.
        Effects never steal focus and none of them run in a loop a keyboard user
        has to wait out.
      </p>

      <h2 className="section-title">Check it yourself</h2>
      <FxCode
        lang="css"
        title="reduced-motion.css"
        code={`/* Force the static path locally, without touching OS settings: */\n@media (prefers-reduced-motion: reduce) {\n  /* every Flint effect skips the flight and resolves at once */\n}`}
      />
      <p className="dc-note">
        Or emulate the media feature in DevTools under Rendering → Emulate
        prefers-reduced-motion, and run the bench above against it.
      </p>
    </div>
  );
}
