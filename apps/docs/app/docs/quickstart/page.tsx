import Link from "next/link";
import { InstallTabs } from "@/components/install-tabs";
import { FxCode } from "@/components/fx/fx-kit";

export const metadata = { title: "Quickstart" };

export default function Quickstart() {
  return (
    <div className="fx-view">
      <header className="head">
        <h1>Quickstart</h1>
        <p className="sub">
          Install the package, attach one ref to any element, and call one
          function. The grain engine snapshots the node, runs the effect and
          resolves when the last grain lands. No config, no CSS framework
          required.
        </p>
      </header>

      <h2 className="section-title">1. Install</h2>
      <InstallTabs />
      <p className="dc-text">
        Flint is a single ESM + CJS package with React 18+ as its only peer
        dependency. All thirty-three effects share one hand-written Canvas2D
        grain engine, and the whole surface tree-shakes to what you import —
        pulling in <code>useDissolve</code> gets you the hook and the engine,
        nothing else.
      </p>

      <h2 className="section-title">2. Dissolve anything</h2>
      <FxCode
        title="inbox.tsx"
        code={`import { useDissolve } from "react-flint";\n\nexport function MailRow({ mail, onRemove }) {\n  const { ref, dissolving, dissolve } = useDissolve();\n\n  return (\n    <div\n      ref={ref}\n      style={{ opacity: dissolving ? 0 : 1 }}\n      onClick={async () => {\n        await dissolve({ preset: "dust", grain: 3, duration: 1500 });\n        onRemove(mail.id);\n      }}\n    >\n      {mail.subject}\n    </div>\n  );\n}`}
      />
      <p className="dc-text">
        The hook is a client component boundary already marked for you, so this
        works straight away in a Next.js App Router page, a Remix route, or any
        Vite React app. Hide the original with <code>dissolving</code> and do
        your state update after the <code>await</code>.
      </p>

      <h3 className="section-title">The thirty-three presets</h3>
      <p className="dc-text">
        Exits: <code>dust</code>, <code>sand</code>, <code>ember</code>,{" "}
        <code>pixel</code>, <code>vortex</code>, <code>shatter</code>,{" "}
        <code>stream</code>, <code>puff</code>, <code>shred</code>,{" "}
        <code>crush</code>, <code>ripple</code>, <code>crumble</code>,{" "}
        <code>sweep</code>, <code>unravel</code>, <code>evaporate</code>.
        Entrances: <code>gather</code>, <code>rain</code>, <code>print</code>,{" "}
        <code>sparkle</code>, <code>sink</code>, <code>unfold</code>,{" "}
        <code>bloom</code>. Gestures: <code>snap</code>, <code>fling</code>,{" "}
        <code>charge</code>. Special: <code>morph</code>, <code>zap</code>,{" "}
        <code>iris</code>, <code>blinds</code>. Casual: <code>peel</code>,{" "}
        <code>melt</code>, <code>confetti</code>, <code>fizz</code>.
      </p>

      <h2 className="section-title">3. Use the ready-made wrappers</h2>
      <p className="dc-text">
        For the common shapes there is a purpose-built hook so you do not have
        to wire the gesture yourself:
      </p>
      <FxCode
        code={`import { DissolveIn, useDissolveMorph, useDissolvePeel } from "react-flint";\n\n// Mount with a grain entrance\n<DissolveIn preset="gather">assembled</DissolveIn>\n\n// Cross-fade two views by brightness\nconst { refA, refB, morph } = useDissolveMorph();\n\n// Drag a sticker corner, it peels and flies\nconst { ref, gesture, style } = useDissolvePeel({ onCommit: drop });`}
      />
      <p className="dc-text">
        <code>useDissolveHold</code> is the same idea for press-and-hold: hold
        to charge the grain, release to commit.
      </p>

      <h2 className="section-title">4. Respect reduced motion</h2>
      <p className="dc-text">
        You do nothing. The engine reads <code>prefers-reduced-motion</code>{" "}
        through a live subscription — the effect is skipped and the promise
        resolves at once, so your state update after the <code>await</code>{" "}
        still runs. Toggling the OS setting mid-session works without a reload.
        See <Link href="/docs/accessibility">Accessibility</Link> for the
        details.
      </p>

      <h2 className="section-title">Next steps</h2>
      <ul className="dc-text">
        <li>
          <Link href="/docs/effects">All effects</Link>: the thirty-three
          presets, each with a tunable playground and copy-paste code
        </li>
        <li>
          <Link href="/docs/examples">Examples</Link>: every effect running live
          on one page
        </li>
        <li>
          Start with <Link href="/docs/effects/dust">Dust</Link> if you just want
          something to blow away.
        </li>
      </ul>
    </div>
  );
}
