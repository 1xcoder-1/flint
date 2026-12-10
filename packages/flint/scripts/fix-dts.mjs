// tsc emits declaration files with extension-less relative specifiers, which a
// consumer using moduleResolution "node16" or "nodenext" rejects (TS2834). Point
// every relative specifier at the ".js" the consumer's resolver maps back to the
// adjacent ".d.ts".
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : p.endsWith(".d.ts") ? [p] : [];
  });

const fix = (code) =>
  code.replace(/(\bfrom\s*|\bimport\s*\(\s*)(["'])(\.\.?\/[^"']+)\2/g, (all, head, q, spec) =>
    /\.(js|mjs|cjs|json|css)$/.test(spec) ? all : `${head}${q}${spec}.js${q}`,
  );

let changed = 0;
for (const file of walk("dist")) {
  const code = readFileSync(file, "utf8");
  const next = fix(code);
  if (next !== code) {
    writeFileSync(file, next);
    changed++;
  }
}
console.log(`fix-dts: rewrote relative specifiers in ${changed} declaration files`);
