"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

const MANAGERS = [
  { id: "npm", label: "npm", cmd: "npm install @flintt/react-flint" },
  { id: "pnpm", label: "pnpm", cmd: "pnpm add @flintt/react-flint" },
  { id: "yarn", label: "yarn", cmd: "yarn add @flintt/react-flint" },
  { id: "bun", label: "bun", cmd: "bun add @flintt/react-flint" },
] as const;

type ManagerId = (typeof MANAGERS)[number]["id"];

const TREE = `node_modules/@flintt/react-flint/
  dist/
    index.js
    index.d.ts
  package.json
app/globals.css  + theme`;

const CUSTOMIZE_SNIPPET = `import { useFlint } from "@flintt/react-flint";

const { ref, flint } = useFlint();

await flint({
  preset: "ember",
  duration: 800,
});`;

export function InstallSection() {
  const [active, setActive] = useState<ManagerId>("npm");
  const [copied, setCopied] = useState<"cmd" | "tree" | "code" | null>(null);
  const [announcement, setAnnouncement] = useState("");
  const tabsRef = useRef<HTMLDivElement>(null);

  const current = MANAGERS.find((m) => m.id === active) ?? MANAGERS[0];

  const onTabKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const keys = ["ArrowLeft", "ArrowRight", "Home", "End"];
    if (!keys.includes(e.key)) return;
    e.preventDefault();
    const index = MANAGERS.findIndex((m) => m.id === active);
    let next = index;
    if (e.key === "ArrowRight") next = index === MANAGERS.length - 1 ? 0 : index + 1;
    if (e.key === "ArrowLeft") next = index === 0 ? MANAGERS.length - 1 : index - 1;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = MANAGERS.length - 1;
    const id = MANAGERS[next].id;
    setActive(id);
    tabsRef.current?.querySelector<HTMLButtonElement>(`[data-tab='${id}']`)?.focus();
  };

  useEffect(() => {
    if (!copied) return;
    const t = window.setTimeout(() => setCopied(null), 1600);
    return () => window.clearTimeout(t);
  }, [copied]);

  async function copy(
    text: string,
    kind: "cmd" | "tree" | "code",
    message: string,
  ) {
    try {
      await navigator.clipboard?.writeText(text);
    } catch {
      /* Clipboard permission can be denied; the visual confirmation still runs. */
    }
    setCopied(kind);
    setAnnouncement(message);
  }

  return (
    <section className="section" id="install">
      <div className="section-head flex flex-wrap items-end justify-between gap-6">
        <div>
          <h2>One command. Then it&rsquo;s yours.</h2>
          <p>
            No package to install and keep up with. Each component is copied
            into your project, where you can read it, change it, and ship it.
          </p>
        </div>
        <a className="paper-cta" href="/docs/quickstart">
          Read the installation guide →
        </a>
      </div>

      <div className="install-deck">
        {/* Card 01 — Left, tilted & tucked behind middle card */}
        <article className="install-deck-card install-deck-card--left">
          <div className="install-deck-head">
            <span className="install-step-n">01</span>
            <span className="install-deck-tag">Install</span>
          </div>
          <h3>Run one command</h3>
          <p className="install-deck-desc">
            The package manager fetches the library and everything it needs.
          </p>

          <div className="install-deck-box">
            <div
              ref={tabsRef}
              role="tablist"
              aria-label="Package manager"
              className="install-tabs"
              onKeyDown={onTabKeyDown}
            >
              {MANAGERS.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  role="tab"
                  data-tab={m.id}
                  aria-selected={m.id === active}
                  tabIndex={m.id === active ? 0 : -1}
                  className="install-tab"
                  onClick={() => setActive(m.id)}
                >
                  {m.label}
                </button>
              ))}
            </div>

            <div
              role="tabpanel"
              aria-label={`${current.label} install command`}
              className="install-card"
            >
              <div className="install-card-head">
                <span className="font-mono">Terminal</span>
                <button
                  type="button"
                  className="install-copy-btn"
                  aria-label={copied === "cmd" ? "Command copied" : "Copy command"}
                  onClick={() =>
                    copy(current.cmd, "cmd", `${current.label} command copied`)
                  }
                >
                  {copied === "cmd" ? (
                    <Check size={14} strokeWidth={1.8} aria-hidden="true" />
                  ) : (
                    <Copy size={14} strokeWidth={1.8} aria-hidden="true" />
                  )}
                </button>
              </div>
              <div className="install-code" key={current.id}>
                <code>
                  <span className="install-cmd-accent">
                    {current.cmd.split(" ")[0]}
                  </span>
                  <span className="install-cmd-rest">
                    {current.cmd.slice(current.cmd.split(" ")[0].length)}
                  </span>
                </code>
              </div>
            </div>
          </div>
        </article>

        {/* Card 02 — Middle, elevated slightly higher & in front */}
        <article className="install-deck-card install-deck-card--center">
          <div className="install-deck-head">
            <span className="install-step-n">02</span>
            <span className="install-deck-tag">Source</span>
          </div>
          <h3>It lands as source</h3>
          <p className="install-deck-desc">
            Plain files in your repo, next to your own components. No runtime to
            update.
          </p>

          <div className="install-card install-card--tree">
            <div className="install-card-head">
              <span className="font-mono">What lands in your project</span>
              <button
                type="button"
                className="install-copy-btn"
                aria-label={
                  copied === "tree" ? "File tree copied" : "Copy file tree"
                }
                onClick={() => copy(TREE, "tree", "File tree copied")}
              >
                {copied === "tree" ? (
                  <Check size={14} strokeWidth={1.8} aria-hidden="true" />
                ) : (
                  <Copy size={14} strokeWidth={1.8} aria-hidden="true" />
                )}
              </button>
            </div>
            <pre className="install-tree">
              <span className="hl-dir">node_modules/@flintt/react-flint/</span>
              {"\n"}
              {"  "}
              <span className="hl-dir">dist/</span>
              {"\n"}
              {"    "}
              <span className="hl-file">index.js</span>
              {"\n"}
              {"    "}
              <span className="hl-file">index.d.ts</span>
              {"\n"}
              {"  "}
              <span className="hl-file">package.json</span>
              {"\n"}
              <span className="hl-dir">app/</span>
              <span className="hl-file">globals.css</span>
              {"  "}
              <span className="hl-accent">+ theme</span>
            </pre>
          </div>
        </article>

        {/* Card 03 — Right, tilted & tucked behind middle card */}
        <article className="install-deck-card install-deck-card--right">
          <div className="install-deck-head">
            <span className="install-step-n">03</span>
            <span className="install-deck-tag">Customize</span>
          </div>
          <h3>Change anything</h3>
          <p className="install-deck-desc">
            Edit the markup, the motion, the colours. It&rsquo;s your code now.
          </p>

          <div className="install-card">
            <div className="install-card-head">
              <span className="font-mono">preset.tsx</span>
              <button
                type="button"
                className="install-copy-btn"
                aria-label={
                  copied === "code" ? "Snippet copied" : "Copy snippet"
                }
                onClick={() =>
                  copy(CUSTOMIZE_SNIPPET, "code", "Snippet copied")
                }
              >
                {copied === "code" ? (
                  <Check size={14} strokeWidth={1.8} aria-hidden="true" />
                ) : (
                  <Copy size={14} strokeWidth={1.8} aria-hidden="true" />
                )}
              </button>
            </div>
            <pre className="install-tree">
              <span className="hl-kw">import</span>{" "}
              <span className="hl-punct">{"{"}</span>{" "}
              <span className="hl-fn">useFlint</span>{" "}
              <span className="hl-punct">{"}"}</span>{" "}
              <span className="hl-kw">from</span>{" "}
              <span className="hl-str">&quot;@flintt/react-flint&quot;</span>
              <span className="hl-punct">;</span>
              {"\n\n"}
              <span className="hl-kw">const</span>{" "}
              <span className="hl-punct">{"{"}</span>{" "}
              <span className="hl-var">ref</span>
              <span className="hl-punct">,</span>{" "}
              <span className="hl-var">flint</span>{" "}
              <span className="hl-punct">{"}"}</span>{" "}
              <span className="hl-punct">=</span>{" "}
              <span className="hl-fn">useFlint</span>
              <span className="hl-punct">();</span>
              {"\n\n"}
              <span className="hl-kw">await</span>{" "}
              <span className="hl-fn">flint</span>
              <span className="hl-punct">({"{"}</span>
              {"\n"}
              {"  "}
              <span className="hl-prop">preset</span>
              <span className="hl-punct">:</span>{" "}
              <span className="hl-str">&quot;ember&quot;</span>
              <span className="hl-punct">,</span>
              {"\n"}
              {"  "}
              <span className="hl-prop">duration</span>
              <span className="hl-punct">:</span>{" "}
              <span className="hl-num">800</span>
              <span className="hl-punct">,</span>
              {"\n"}
              <span className="hl-punct">{"});"}</span>
            </pre>
          </div>

          <p className="install-note">
            Swap <code className="install-note-code">ember</code> for any of the
            42 presets.
          </p>
        </article>
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {announcement}
      </p>
    </section>
  );
}
