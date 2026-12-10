import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["esm", "cjs"],
  // tsup cannot bundle declarations here: its rollup-plugin-dts pass needs the
  // TypeScript compiler API, which typescript@7 does not ship. The declarations
  // come from tsc instead, and scripts/fix-dts.mjs makes their specifiers valid.
  dts: false,
  external: ["react", "react-dom"],
  // Bundling the client modules into one file drops their per-file
  // directives, and the shipped file is the one a framework reads. The line
  // goes back on the bundle so an app can render these from a server component.
  // The extra rollup pass has to go with it: it is the pass that throws the
  // directive away again, and an application's bundler already tree-shakes
  // through `sideEffects`, so nothing is lost but a duplicate of that job.
  banner: { js: '"use client";' },
});
