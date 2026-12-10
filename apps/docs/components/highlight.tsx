"use client";

import { createHighlighterCoreSync } from "shiki/core";
import { createJavaScriptRegexEngine } from "shiki/engine/javascript";
import tsx from "shiki/langs/tsx.mjs";
import ts from "shiki/langs/ts.mjs";
import jsx from "shiki/langs/jsx.mjs";
import js from "shiki/langs/js.mjs";
import json from "shiki/langs/json.mjs";
import css from "shiki/langs/css.mjs";
import bash from "shiki/langs/bash.mjs";
import html from "shiki/langs/html.mjs";
import githubDark from "shiki/themes/github-dark.mjs";

/**
 * Editor-grade syntax highlighting via Shiki — the same TextMate grammar
 * engine VS Code uses. Highlighting runs SYNCHRONOUSLY through Shiki's pure
 * JavaScript regex engine, so the very first paint (server or client) already
 * carries coloured tokens — the code never appears as plain text first, and
 * hydration output matches the server HTML exactly.
 * The theme is github-dark, the exact theme the tensum reference ships;
 * the site is dark-only, so one theme suffices.
 * The HTML is produced locally by Shiki from repo-controlled snippet
 * strings — no user input ever reaches it.
 */
const THEME = "github-dark";

const highlighter = createHighlighterCoreSync({
  langs: [tsx, ts, jsx, js, json, css, bash, html],
  themes: [githubDark],
  engine: createJavaScriptRegexEngine(),
});

const cache = new Map<string, string>();

function highlight(code: string, lang: string): string | undefined {
  const key = `${lang}\u0000${code}`;
  const hit = cache.get(key);
  if (hit !== undefined) return hit || undefined;
  try {
    const out = highlighter.codeToHtml(code, { lang, theme: THEME });
    cache.set(key, out);
    return out;
  } catch {
    // Highlighting is decoration, never a hard dependency: mark the snippet
    // as un-highlightable and the plain-text fallback below stays.
    console.warn(`[docs] shiki could not highlight a ${lang} snippet`);
    cache.set(key, "");
    return undefined;
  }
}

export function Highlighted({
  code,
  lang = "tsx",
}: {
  code: string;
  lang?: string;
}) {
  const html = highlight(code, lang);
  if (!html) {
    return (
      <pre className="hl">
        <code>{code}</code>
      </pre>
    );
  }
  return <div className="hl" dangerouslySetInnerHTML={{ __html: html }} />;
}
