<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Design system — read before touching UI

`app/globals.css` is the only styling layer. There is no second stylesheet, no
component library and no shadcn token set. If a value is not a token in the
`@theme` block, add the token instead of writing a literal.

**Skills to apply on every UI change.** Run these lenses before saying a change
is done:

| Skill | Source | Applies to |
| --- | --- | --- |
| Astryx design conventions | `github.com/meta/astryx` (Design Conventions, API Conventions) | component API, theming by CSS custom properties, composition over wrapping |
| Apple Design | `github.com/dickwu/apple-design-skill` | accessibility first, one colour one meaning, boldness spent in one place, remove one accessory |
| Awwwards standard | `github.com/SandroHub013/awwwards-skill` | 7.0 bar, one signature moment, `references/14-anti-patterns.md` before finishing |
| `better-typography` | `.agents/skills` | scale, measure, line-height, wrapping, tabular numbers |
| `better-ui` | `.agents/skills` | radius (outer = inner + padding), shadows vs borders, press `0.96`, icon stroke matching text weight |
| `better-layout` | `.agents/skills` | space over lines, shared edges, logical properties, sticky-header scroll padding |
| `better-colors` | `.agents/skills` | one colour one meaning, ramps per role, measured contrast |
| `better-interface` / `better-writing` | `.agents/skills` | review pass, copy in the interface voice |

**Hard rules in this app**

- Six type steps only: `--text-xs|sm|base|lg|xl|2xl`. No half-pixel sizes.
- Four surfaces only: `page`, `sheet`, `surface`, `raised`, plus `line` and
  `rule`. A new near-black is a bug.
- One accent, `--color-accent`, and one meaning: interaction and the live
effect. Kickers, labels and borders use `faint` / `line`.
- Three radii, two durations, one easing. Press state is `0.96` at `150ms`;
  entrances are `300ms`, `translateY(12px)`, no blur.
- Geist for text, UI and secondary copy; Geist Mono for code and overlines
  only; Cal Sans for the hero headline only. Never body copy in mono.
- One signature moment per page. Decorative glows, dot grids and reveal-on-scroll
  on chrome are anti-patterns.
