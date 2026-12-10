"use client";

import { useEffect, useRef, useState } from "react";
import {
  IconPnpm,
  IconNpm,
  IconBun,
  IconYarn,
  IconDeno,
  IconAntigravity,
  IconClaude,
  IconCursor,
  IconChatGPT,
  IconV0,
  IconWindsurf,
  IconCopy,
  IconCheck,
  IconChevron,
} from "./brand-icons";
import { copyText } from "./clipboard";

export const MANAGERS = [
  { id: "pnpm", label: "pnpm", cmd: "pnpm add @flintt/react-flint", icon: IconPnpm },
  { id: "npm", label: "npm", cmd: "npm i @flintt/react-flint", icon: IconNpm },
  { id: "bun", label: "bun", cmd: "bun add @flintt/react-flint", icon: IconBun },
  { id: "yarn", label: "yarn", cmd: "yarn add @flintt/react-flint", icon: IconYarn },
  { id: "deno", label: "deno", cmd: "deno add npm:@flintt/react-flint", icon: IconDeno },
] as const;

export type ManagerId = (typeof MANAGERS)[number]["id"];

export const AI_AGENTS = [
  {
    id: "antigravity",
    name: "Antigravity",
    icon: IconAntigravity,
  },
  {
    id: "claude",
    name: "Claude Code",
    icon: IconClaude,
  },
  {
    id: "cursor",
    name: "Cursor",
    icon: IconCursor,
  },
  {
    id: "chatgpt",
    name: "ChatGPT",
    icon: IconChatGPT,
  },
  {
    id: "v0",
    name: "v0 / Bolt",
    icon: IconV0,
  },
  {
    id: "windsurf",
    name: "Windsurf",
    icon: IconWindsurf,
  },
] as const;

export type AgentId = (typeof AI_AGENTS)[number]["id"];

function getAgentPrompt(agentId: AgentId, cmd: string) {
  if (agentId === "antigravity") {
    return `# Google Antigravity — Flint instructions

Install package:
${cmd}

Package summary:
- "@flintt/react-flint" provides zero-runtime-dependency React grain effects (React 18+) on one Canvas2D engine.
- Fully compatible with Next.js App Router (SSR-safe, zero hydration mismatch, no "use client" wrapper needed).
- Reduced motion (prefers-reduced-motion) skips the effect and resolves instantly.
- 42 presets: dust, sand, ember, pixel, vortex, shatter, stream, puff, shred, crush, ripple, gather, rain, print, sparkle, sink, snap, fling, charge, morph, zap, peel, melt, crumble, sweep, evaporate, unfold, bloom, iris, blinds, confetti, fizz, ash, glitch, frost, scatter, dew, weave, tide, tunnel, phosphor, popcorn.

Import in client components:
import { useFlint, FlintIn, useFlintHold, useFlintMorph, useFlintPeel } from "@flintt/react-flint";

Usage example:
const { ref, flinting, flint } = useFlint();
<div ref={ref} style={{ opacity: flinting ? 0 : 1 }}><Card /></div>
await flint({ preset: "dust", grain: 3, duration: 1500 });`;
  }

  if (agentId === "claude") {
    return `# Claude Code instructions for Flint

Add dependency:
${cmd}

Guidelines:
1. Import useFlint (and FlintIn / useFlintHold / useFlintMorph / useFlintPeel) directly from "@flintt/react-flint".
2. Zero external dependencies; one hand-written Canvas2D grain engine underneath.
3. SSR-safe with Next.js 14/15/16 App Router.
4. Every effect honours prefers-reduced-motion: the promise resolves at once, so keep state updates after the await.`;
  }

  if (agentId === "cursor") {
    return `# .cursorrules for Flint

Install:
${cmd}

Rules:
- Library: "@flintt/react-flint" (React grain effects on a Canvas2D engine, one useFlint hook).
- Presets: dust, sand, ember, pixel, vortex, shatter, stream, puff, shred, crush, ripple, gather, rain, print, sparkle, sink, snap, fling, charge, morph, zap, peel, melt, crumble, sweep, evaporate, unfold, bloom, iris, blinds, confetti, fizz, ash, glitch, frost, scatter, dew, weave, tide, tunnel, phosphor, popcorn.
- No Framer Motion or GSAP needed for grain motion.
- SSR-safe, zero layout shift (CLS = 0).`;
  }

  if (agentId === "chatgpt") {
    return `# OpenAI ChatGPT Custom Prompt for Flint

To add grain motion, install:
${cmd}

Use Flint effects:
- const { ref, flinting, flint } = useFlint(); then await flint({ preset: "shatter" })
- <FlintIn preset="gather">mounts with a grain entrance</FlintIn>
- useFlintHold / useFlintMorph / useFlintPeel for press-and-hold, morph and sticker peel`;
  }

  if (agentId === "v0") {
    return `Install Flint via "${cmd}".
Burst any element on click with const { ref, flinting, flint } = useFlint(); and await flint({ preset: "dust" });`;
  }

  return `# Windsurf / Codeium instructions for Flint

Install: ${cmd}
Run any of the 42 grain effects on any element with useFlint from "@flintt/react-flint": dust, sand, ember, pixel, vortex, shatter, stream, puff, shred, crush, gather, rain, print, sparkle, sink, snap, fling, charge, morph, zap, peel, melt, crumble, sweep, evaporate, unfold, bloom, iris, blinds, confetti, fizz, ash, glitch, frost, scatter, dew, weave, tide, tunnel, phosphor, popcorn.`;
}

async function writeClipboard(text: string) {
  return copyText(text);
}

export function InstallTabs() {
  const [activePm, setActivePm] = useState<ManagerId>("pnpm");
  const [activeAgent, setActiveAgent] = useState<AgentId>("antigravity");
  const [openMenu, setOpenMenu] = useState<"pm" | "agent" | null>(null);
  const [copied, setCopied] = useState<"cmd" | "agent" | null>(null);
  const [announcement, setAnnouncement] = useState("");
  const rootRef = useRef<HTMLDivElement>(null);
  const pmTriggerRef = useRef<HTMLButtonElement>(null);
  const agentTriggerRef = useRef<HTMLButtonElement>(null);

  const currentPm = MANAGERS.find((m) => m.id === activePm) || MANAGERS[0];
  const currentAgent = AI_AGENTS.find((a) => a.id === activeAgent) || AI_AGENTS[0];

  const CurrentPmIcon = currentPm.icon;

  // Dismiss menu on outside click or Escape
  useEffect(() => {
    if (!openMenu) return;
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenMenu(null);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [openMenu]);

  const flash = (kind: "cmd" | "agent", message: string) => {
    setCopied(kind);
    setAnnouncement(message);
    setTimeout(() => setCopied(null), 1800);
  };

  /** Opens a menu and puts the keyboard on it: the current choice if there
   *  is one, otherwise the first option. */
  const openWithFocus = (menu: "pm" | "agent") => {
    setOpenMenu(menu);
    const selector =
      menu === "pm"
        ? ".pm-dropdown [role='menuitemradio']"
        : ".agent-dropdown [role='menuitemradio']";
    window.requestAnimationFrame(() => {
      const list = rootRef.current?.querySelector<HTMLElement>(selector);
      list?.focus();
    });
  };

  /** Arrow keys walk the open menu; Home/End jump; Escape closes and hands
   *  focus back to the button that opened it. */
  const onMenuKeyDown = (e: React.KeyboardEvent<HTMLUListElement>) => {
    const items = Array.from(
      e.currentTarget.querySelectorAll<HTMLButtonElement>("[role='menuitemradio']"),
    );
    const index = items.indexOf(document.activeElement as HTMLButtonElement);
    const last = items.length - 1;
    let next = -1;

    if (e.key === "ArrowDown") next = index < 0 ? 0 : index === last ? 0 : index + 1;
    else if (e.key === "ArrowUp") next = index < 0 ? last : index === 0 ? last : index - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    else if (e.key === "Escape" || e.key === "Tab") {
      const trigger = openMenu === "pm" ? pmTriggerRef.current : agentTriggerRef.current;
      setOpenMenu(null);
      if (e.key === "Escape") {
        e.preventDefault();
        trigger?.focus();
      }
      return;
    }

    if (next >= 0) {
      e.preventDefault();
      items[next]?.focus();
    }
  };

  const copyCmd = async () => {
    flash("cmd", `Install command copied: ${currentPm.cmd}`);
    await writeClipboard(currentPm.cmd);
  };

  const copyAgent = async (agentId?: AgentId) => {
    const chosen = agentId || activeAgent;
    if (agentId) setActiveAgent(agentId);
    const name =
      AI_AGENTS.find((a) => a.id === chosen)?.name ?? currentAgent.name;
    flash("agent", `${name} prompt copied to the clipboard`);
    await writeClipboard(getAgentPrompt(chosen, currentPm.cmd));
  };

  return (
    <div className="install-actions-group" ref={rootRef}>
      {/* 1. Install Command Control with Real PM Icons & PM Switcher */}
      <div className="install-command-bar">
        <button
          type="button"
          className="cmd-main-btn"
          aria-label={copied === "cmd" ? "Command copied" : "Copy install command"}
          onClick={copyCmd}
        >
          <span className="brand-icon-wrap">
            <CurrentPmIcon size={16} />
          </span>
          <code className="cmd-text">{currentPm.cmd}</code>
          <span className="cmd-copy-icon" aria-hidden="true">
            {copied === "cmd" ? <IconCheck size={14} /> : <IconCopy size={14} />}
          </span>
        </button>

        <button
          ref={pmTriggerRef}
          type="button"
          className="cmd-chevron-btn"
          aria-haspopup="menu"
          aria-expanded={openMenu === "pm"}
          aria-label="Choose package manager"
          onClick={() =>
            openMenu === "pm" ? setOpenMenu(null) : openWithFocus("pm")
          }
          onKeyDown={(e) => {
            if (e.key === "ArrowDown" || e.key === "ArrowUp") {
              e.preventDefault();
              openWithFocus("pm");
            }
          }}
        >
          <IconChevron size={12} />
        </button>

        {openMenu === "pm" && (
          <ul
            className="custom-dropdown-menu pm-dropdown"
            role="menu"
            aria-label="Package Manager"
            onKeyDown={onMenuKeyDown}
          >
            {MANAGERS.map((m) => {
              const Icon = m.icon;
              const isSelected = m.id === activePm;
              return (
                <li key={m.id} role="none">
                  <button
                    type="button"
                    role="menuitemradio"
                    aria-checked={isSelected}
                    className={`dropdown-item ${isSelected ? "selected" : ""}`}
                    onClick={() => {
                      setActivePm(m.id);
                      setOpenMenu(null);
                      pmTriggerRef.current?.focus();
                    }}
                  >
                    <span className="dropdown-item-icon">
                      <Icon size={16} />
                    </span>
                    <span className="dropdown-item-label">{m.label}</span>
                    {isSelected && (
                      <span className="dropdown-item-check">
                        <IconCheck size={14} />
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* 2. AI Prompt Button: Clean without brand icon on the button; Menu shows name and icon */}
      <div className="ai-prompt-bar">
        <button
          type="button"
          className="prompt-main-btn"
          aria-label={copied === "agent" ? `Copied for ${currentAgent.name}` : `Copy prompt for ${currentAgent.name}`}
          onClick={() => copyAgent()}
        >
          <span className="prompt-label">
            {copied === "agent" ? "Copied prompt!" : "Copy prompt"}
          </span>
          <span className="prompt-copy-icon" aria-hidden="true">
            {copied === "agent" ? <IconCheck size={14} /> : <IconCopy size={14} />}
          </span>
        </button>

        <button
          ref={agentTriggerRef}
          type="button"
          className="prompt-chevron-btn"
          aria-haspopup="menu"
          aria-expanded={openMenu === "agent"}
          aria-label="Choose AI assistant prompt format"
          onClick={() =>
            openMenu === "agent" ? setOpenMenu(null) : openWithFocus("agent")
          }
          onKeyDown={(e) => {
            if (e.key === "ArrowDown" || e.key === "ArrowUp") {
              e.preventDefault();
              openWithFocus("agent");
            }
          }}
        >
          <IconChevron size={12} />
        </button>

        {openMenu === "agent" && (
          <ul
            className="custom-dropdown-menu agent-dropdown"
            role="menu"
            aria-label="AI Assistant format"
            onKeyDown={onMenuKeyDown}
          >
            {AI_AGENTS.map((agent) => {
              const Icon = agent.icon;
              const isSelected = agent.id === activeAgent;
              return (
                <li key={agent.id} role="none">
                  <button
                    type="button"
                    role="menuitemradio"
                    aria-checked={isSelected}
                    className={`dropdown-item ${isSelected ? "selected" : ""}`}
                    onClick={() => {
                      copyAgent(agent.id);
                      setOpenMenu(null);
                      agentTriggerRef.current?.focus();
                    }}
                  >
                    <span className="dropdown-item-icon">
                      <Icon size={18} />
                    </span>
                    <span className="dropdown-item-label">{agent.name}</span>
                    {isSelected && (
                      <span className="dropdown-item-check">
                        <IconCheck size={14} />
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* Copy actions confirm themselves out loud, not only with an icon. */}
      <p className="sr-only" role="status" aria-live="polite">
        {announcement}
      </p>
    </div>
  );
}
