// @vitest-environment node
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { renderToString } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import {
  FlintIn,
  useFlint,
  useFlintHold,
  useFlintMorph,
  useFlintPeel,
} from "../src/index";

/**
 * This file has no window and no document, on purpose. A component that reaches
 * for the browser while it renders passes every test in an environment that has
 * one and throws on someone's server, and a hydration mismatch shows up first as
 * a React warning rather than as a failing assertion.
 */

const samples = [
  <FlintIn preset="gather">assembled</FlintIn>,
  <FlintIn preset="dust">blown away</FlintIn>,
];

describe("ssr safety", () => {
  it("has no browser to lean on", () => {
    expect(typeof window).toBe("undefined");
    expect(typeof document).toBe("undefined");
  });

  it("renders every component to a string", () => {
    for (const element of samples) expect(renderToString(element)).toContain("<");
  });

  it("keeps the words in the markup, where a reader without script finds them", () => {
    expect(renderToString(<FlintIn preset="gather">assembled</FlintIn>)).toContain("assembled");
  });

  it("renders without saying anything", () => {
    const errors = vi.spyOn(console, "error").mockImplementation(() => {});
    const warnings = vi.spyOn(console, "warn").mockImplementation(() => {});
    for (const element of samples) renderToString(element);
    expect(errors).not.toHaveBeenCalled();
    expect(warnings).not.toHaveBeenCalled();
  });

  it("does not touch the DOM from the engine at import time", async () => {
    // Re-importing in a windowless node proves the grain engine stays inert
    // until play() or morph() runs in a browser.
    const engine = await import("../src/grain/engine");
    expect(engine.play).toBeTypeOf("function");
    expect(typeof globalThis.document).toBe("undefined");
  });

  it("exports the hooks the docs promise", () => {
    expect(useFlint).toBeTypeOf("function");
    expect(useFlintHold).toBeTypeOf("function");
    expect(useFlintMorph).toBeTypeOf("function");
    expect(useFlintPeel).toBeTypeOf("function");
  });

  it("keeps effect internals in a meaningfully named folder", () => {
    const src = fileURLToPath(new URL("../src/", import.meta.url));
    const entry = readFileSync(join(src, "index.ts"), "utf8");

    expect(existsSync(join(src, "effects"))).toBe(true);
    expect(existsSync(join(src, "dissolve"))).toBe(false);
    expect(entry).toContain('"./effects/');
  });

  it("uses the Flint package identity across the workspace", () => {
    const root = fileURLToPath(new URL("../../../", import.meta.url));
    const pkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
    const workspace = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
    const docs = JSON.parse(readFileSync(join(root, "apps/docs/package.json"), "utf8"));
    const nextConfig = readFileSync(join(root, "apps/docs/next.config.ts"), "utf8");

    expect(pkg.name).toBe("@flintt/react-flint");
    expect(pkg.version).toMatch(/^\d+\.\d+\.\d+$/);
    expect(workspace.name).toBe("flint-monorepo");
    expect(workspace.scripts.build).toContain("@flintt/react-flint");
    expect(docs.dependencies["@flintt/react-flint"]).toBe("workspace:*");
    expect(docs.dependencies["react-" + "swash"]).toBeUndefined();
    expect(nextConfig).toContain('"@flintt/react-flint"');
    expect(nextConfig).not.toContain('"react-' + 'swash"');
  });

  it("keeps the dissolve names out of the public surface", () => {
    const entry = readFileSync(new URL("../src/index.ts", import.meta.url), "utf8");
    const types = readFileSync(new URL("../src/effects/types.ts", import.meta.url), "utf8");
    const grain = readFileSync(new URL("../src/effects/use-grain.ts", import.meta.url), "utf8");
    const exported = [
      "useFlint", "FlintIn", "useFlintHold", "useFlintMorph", "useFlintPeel",
      "FlintInProps", "FlintOptions", "UseFlintResult", "SwashBox",
      "SwashOrigin", "SwashPoint", "SwashPreset",
    ];
    const retired = [
      "useDissolve", "DissolveIn", "useDissolveHold", "useDissolveMorph",
      "useDissolvePeel", "DissolveInProps", "DissolveOptions", "UseDissolveResult",
      "dissolve", "dissolving",
    ];

    for (const name of exported) expect(entry).toContain(name);
    for (const name of retired) {
      expect(entry).not.toContain(name);
      expect(types).not.toContain(name);
      expect(grain).not.toContain(name);
    }
    expect(entry).not.toContain("react-" + "swash");
  });

  it("keeps retired scripts deleted", () => {
    const pkg = fileURLToPath(new URL("../", import.meta.url));
    expect(existsSync(join(pkg, "scripts/gates.mjs"))).toBe(false);
    expect(existsSync(join(pkg, "scripts/smoke.mjs"))).toBe(false);
  });

  it("ships declarations a node16 consumer can resolve", () => {
    const entry = join(fileURLToPath(new URL("../", import.meta.url)), "dist", "index.d.ts");
    // Written by the build, so a bare `vitest run` on a clean checkout skips it.
    if (!existsSync(entry)) return;
    const code = readFileSync(entry, "utf8");
    const relative = [...code.matchAll(/from\s*["'](\.[^"']+)["']/g)].map((m) => m[1]);

    expect(relative.length).toBeGreaterThan(0);
    for (const spec of relative) expect(spec, spec).toMatch(/\.js$/);
  });
});
