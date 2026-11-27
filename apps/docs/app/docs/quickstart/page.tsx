import Link from "next/link";
import { InstallTabs } from "@/components/install-tabs";
import { FxCode } from "@/components/fx/fx-kit";
import { FxTry } from "@/components/fx/fx-try";

export const metadata = { title: "Quickstart" };

export default function Quickstart() {
  return (
    <div className="fx-view">
      <header className="head">
        <h1>Quickstart</h1>
        <p className="sub">
          One ref, one call. The engine snapshots the node, runs the effect and
          resolves when the last grain lands.
        </p>
      </header>

      <div className="facts">
        <div className="fact"><b>33</b><span>effects, one engine</span></div>
        <div className="fact"><b>1</b><span>peer: react 18+</span></div>
        <div className="fact"><b>0</b><span>config or CSS needed</span></div>
      </div>

      <p className="dc-text">
        Install the package, attach the ref to anything, call the function. No
        provider and no setup step.
      </p>

      <h2 className="section-title">1. Install</h2>
      <InstallTabs />
      <p className="dc-text">
        A single ESM + CJS package. The surface tree-shakes to what you import —
        pulling in <code>useDissolve</code> gets you the hook and the engine,
        nothing else.
      </p>

      <h2 className="section-title">2. Dissolve anything</h2>
      <p className="dc-text">
        Hide the original with <code>dissolving</code>, do your state update
        after the <code>await</code>. Try it here:
      </p>
      <FxTry />
      <FxCode
        title="inbox.tsx"
        code={`import { useDissolve } from "react-flint";\n\nexport function MailRow({ mail, onRemove }) {\n  const { ref, dissolving, dissolve } = useDissolve();\n\n  return (\n    <div\n      ref={ref}\n      style={{ opacity: dissolving ? 0 : 1 }}\n      onClick={async () => {\n        await dissolve({ preset: "dust", grain: 3, duration: 1500 });\n        onRemove(mail.id);\n      }}\n    >\n      {mail.subject}\n    </div>\n  );\n}`}
      />
      <p className="dc-note">
        The hook is already a client boundary, so this drops straight into a Next
        App Router page, a Remix route or a Vite app.
      </p>

      <h2 className="section-title">3. Reach for a wrapper</h2>
      <p className="dc-text">
        For the common shapes, do not wire the gesture yourself:
      </p>
      <FxCode
        code={`import { DissolveIn, useDissolveMorph, useDissolvePeel } from "react-flint";\n\n// Mount with a grain entrance\n<DissolveIn preset="gather">assembled</DissolveIn>\n\n// Cross-fade two views by brightness\nconst { refA, refB, morph } = useDissolveMorph();\n\n// Drag a sticker corner, it peels and flies\nconst { ref, gesture, style } = useDissolvePeel({ onCommit: drop });`}
      />
      <p className="dc-note">
        <code>useDissolveHold</code> is the same idea for press-and-hold: hold to
        charge, release to commit.
      </p>

      <h2 className="section-title">4. Motion off, logic on</h2>
      <p className="dc-text">
        Nothing to wire. The engine reads <code>prefers-reduced-motion</code> live
        and resolves at once, so the code after your <code>await</code> still
        runs.{" "}
        <Link href="/docs/accessibility">See the accessibility page</Link>.
      </p>

      <h2 className="section-title">Where to next</h2>
      <ul className="dc-note">
        <li><Link href="/docs/effects">All effects</Link> — each with a playground and copyable code</li>
        <li><Link href="/docs/examples">Examples</Link> — every effect running on one page</li>
        <li><Link href="/docs/effects/dust">Dust</Link> — if you just want something to blow away</li>
      </ul>

      <h2 className="section-title">The presets</h2>
      <div className="dc-table-wrap">
        <table className="dc-table">
          <thead><tr><th>Group</th><th>Presets</th></tr></thead>
          <tbody>
            <tr><td>Exits</td><td><code>dust sand ember pixel vortex shatter stream puff shred crush ripple crumble sweep unravel evaporate</code></td></tr>
            <tr><td>Entrances</td><td><code>gather rain print sparkle sink unfold bloom</code></td></tr>
            <tr><td>Gestures</td><td><code>snap fling charge</code></td></tr>
            <tr><td>Special</td><td><code>morph zap iris blinds</code></td></tr>
            <tr><td>Casual</td><td><code>peel melt confetti fizz</code></td></tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
