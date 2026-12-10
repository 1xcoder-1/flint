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
          One ref, one call. The engine snapshots the node, runs the effect and
          resolves when the last grain lands.
        </p>
      </header>

      <h2 className="section-title">1. Install</h2>
      <InstallTabs />
      <p className="dc-text">
        A single ESM + CJS package with React 18+ as its only peer. The surface
        tree-shakes to what you import — pulling in <code>useFlint</code> gets
        you the hook and the engine, nothing else.
      </p>

      <h2 className="section-title">2. Flint anything</h2>
      <p className="dc-text">
        Hide the original with <code>flinting</code>, do your state update
        after the <code>await</code>.
      </p>
      <FxCode
        title="inbox.tsx"
        code={`import { useFlint } from "@flintt/react-flint";\n\ntype MailRowProps = {\n  mail: { id: string; subject: string };\n  onRemove: (id: string) => void;\n};\n\nexport function MailRow({ mail, onRemove }: MailRowProps) {\n  const { ref, flinting, flint } = useFlint();\n\n  return (\n    <div\n      ref={ref}\n      style={{ opacity: flinting ? 0 : 1 }}\n      onClick={async () => {\n        await flint({ preset: "dust", grain: 3, duration: 1500 });\n        onRemove(mail.id);\n      }}\n    >\n      {mail.subject}\n    </div>\n  );\n}`}
      />
      <p className="dc-note">
        The hook is already a client boundary, so this drops straight into a Next
        App Router page, a Remix route or a Vite app.
      </p>

      <h2 className="section-title">3. Reach for a wrapper</h2>
      <p className="dc-text">For the common shapes, do not wire the gesture yourself:</p>
      <FxCode
        code={`import { FlintIn, useFlintMorph, useFlintPeel } from "@flintt/react-flint";\n\n// A child assembles from grain the frame it mounts\n<FlintIn preset="gather">assembled</FlintIn>\n\n// Inside a component: cross-fade two views by brightness\nconst { refA, refB, morph } = useFlintMorph();\n\n// Inside a component: drag a sticker corner, it peels and flies\nconst { ref, gesture, style } = useFlintPeel({ onCommit: () => remove(id) });`}
      />
      <p className="dc-note">
        <code>useFlintHold</code> is the same idea for press-and-hold: hold to
        charge, release to commit.
      </p>

      <h2 className="section-title">4. Motion off, logic on</h2>
      <p className="dc-text">
        Nothing to wire. The engine checks <code>prefers-reduced-motion</code> again at the start of every burst and resolves at once, so the code after your <code>await</code> still runs. <Link href="/docs/accessibility">See the accessibility page</Link>.
      </p>

      <h2 className="section-title">Where to next</h2>
      <ul className="dc-note">
        <li><Link href="/docs/examples">Examples</Link> — every effect running on one page</li>
        <li><Link href="/docs/effects/dust">Dust</Link> — if you just want something to blow away</li>
      </ul>

      <h2 className="section-title">The presets</h2>
      <div className="dc-table-wrap">
        <table className="dc-table">
          <thead><tr><th>Group</th><th>Presets</th></tr></thead>
          <tbody>
            <tr><td>Exits</td><td><code>dust sand ember pixel vortex shatter stream puff shred crush ripple crumble sweep evaporate ash glitch frost scatter</code></td></tr>
            <tr><td>Entrances</td><td><code>gather rain print sparkle sink unfold bloom dew weave tide</code></td></tr>
            <tr><td>Gestures</td><td><code>snap fling charge</code></td></tr>
            <tr><td>Special</td><td><code>morph zap iris blinds tunnel phosphor</code></td></tr>
            <tr><td>Casual</td><td><code>peel melt confetti fizz popcorn</code></td></tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
