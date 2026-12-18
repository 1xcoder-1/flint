"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { IconCheck, IconCopy } from "./brand-icons";
import { copyText } from "./clipboard";

const CMD = "npm i @flintt/react-flint";

const SNIPPET = `import { useFlint } from "@flintt/react-flint";

export default function Card() {
  const { ref, flinting, flint } = useFlint();
  return (
    <div ref={ref} onClick={() => flint({
      preset: "ember",
      grain: 3,
      duration: 1500,
    })}>
      {/* card content */}
    </div>
  );
}`;

const TL = {
  cmdStart: 120,
  cmdEnd: 700,
  install: 850,
  codeStart: 1150,
  codeStep: 120,
  preview: 2400,
  cycle: 9000,
};

const CODE: React.ReactNode[] = [
  <>
    <span className="tok-k">import</span> {"{ "}
    <span className="tok-t">useFlint</span>
    {" } "}
    <span className="tok-k">from</span>{" "}
    <span className="tok-s">&quot;@flintt/react-flint&quot;</span>;
  </>,
  <>&nbsp;</>,
  <>
    <span className="tok-k">export default function</span>{" "}
    <span className="tok-t">Card</span>() {"{"}
  </>,
  <>
    {"  "}
    <span className="tok-k">const</span>{" "}
    {"{ ref, flinting, flint } = "}
    <span className="tok-t">useFlint</span>();
  </>,
  <>
    {"  "}
    <span className="tok-k">return</span> (
  </>,
  <>
    {"    <div "}
    <span className="tok-a">ref</span>
    {"={ref} "}
    <span className="tok-a">onClick</span>
    {"={() => "}
    <span className="tok-t">flint</span>({`{`}
  </>,
  <>
    {"      "}
    <span className="tok-a">preset</span>:{" "}
    <span className="tok-s">&quot;ember&quot;</span>,{" "}
    <span className="tok-a">grain</span>: 3,{" "}
    <span className="tok-a">duration</span>: 1500,
  </>,
  <>{"    })}>"}</>,
  <>{"      {/* card content */}"}</>,
  <>{"    </div>"}</>,
  <>{"  );"}</>,
  <>{"}"}</>,
];

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

function useElapsed(targetRef: RefObject<HTMLDivElement | null>) {
  const [el, setEl] = useState(0);
  useEffect(() => {
    const node = targetRef.current;
    if (!node) return;
    const reduce =
      typeof matchMedia !== "undefined" &&
      matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setEl(TL.cycle);
      return;
    }
    const STEP = 50;
    let raf = 0;
    let start = 0;
    let elapsed = 0;
    let last = -1;
    let running = false;
    const tick = (t: number) => {
      /* Resume from the saved phase after the hero leaves and re-enters view. */
      if (!start) start = t - elapsed;
      elapsed = t - start;
      const at = Math.floor((elapsed % TL.cycle) / STEP) * STEP;
      if (at !== last) {
        last = at;
        setEl(at);
      }
      raf = requestAnimationFrame(tick);
    };
    const startLoop = () => {
      if (running) return;
      running = true;
      start = 0;
      raf = requestAnimationFrame(tick);
    };
    const stopLoop = () => {
      if (!running) return;
      running = false;
      cancelAnimationFrame(raf);
    };
    /* Stop the loop while the hero is off screen; it otherwise re-renders
       React every 50ms for the whole length of the page scroll. */
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) startLoop();
          else stopLoop();
        }
      },
      { rootMargin: "120px 0px" },
    );
    io.observe(node);
    return () => {
      stopLoop();
      io.disconnect();
    };
  }, [targetRef]);
  return el;
}

function vis(el: number, at: number): React.CSSProperties {
  const p = clamp01((el - at) / 260);
  return { opacity: p, transform: `translateY(${(1 - p) * 6}px)` };
}

export function HeroStage() {
  const shellRef = useRef<HTMLDivElement>(null);
  const el = useElapsed(shellRef);
  const [copied, setCopied] = useState(false);
  const typed = CMD.slice(
    0,
    Math.round(CMD.length * clamp01((el - TL.cmdStart) / (TL.cmdEnd - TL.cmdStart)))
  );

  const copy = async () => {
    setCopied(true);
    await copyText(SNIPPET);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="stage-shell" ref={shellRef}>
      <div className="stage">
        <div className="stage-bar">
          <div className="stage-dots" aria-hidden="true">
            <span className="stage-dot" />
            <span className="stage-dot" />
            <span className="stage-dot" />
          </div>
          <span className="stage-title">app/page.tsx</span>
          <button
            type="button"
            className="stage-copy"
            onClick={copy}
            aria-label={copied ? "Example copied" : "Copy example code"}
          >
            {copied ? <IconCheck size={13} /> : <IconCopy size={13} />}
            <span>{copied ? "copied" : "copy"}</span>
          </button>
        </div>
        <div className="stage-body">
          <div className="t-cmd">
            <span className="t-prompt">$ </span>
            {typed}
            {el < TL.install && <span className="cursor-block" />}
          </div>

          <div className="t-install" style={vis(el, TL.install)}>
            added 1 package in 1.2s
          </div>

          <div className="t-code">
            {CODE.map((line, i) => (
              <div
                className="cl"
                key={i}
                style={vis(el, TL.codeStart + i * TL.codeStep)}
              >
                {line}
              </div>
            ))}
          </div>

          <div className="t-preview" style={vis(el, TL.preview)}>
            <span className="t-ok">&#10003;</span>
            ember settled
          </div>
        </div>
      </div>
    </div>
  );
}
