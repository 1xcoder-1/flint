<div align="center">

# Flint

### Tactile grain effects for React

Turn real React elements into dust, embers, shards, flowing sand, and more — then bring them back together with a library of 42 Canvas2D effects.

[![npm version](https://img.shields.io/npm/v/@flintt%2Freact-flint?color=cb7657&label=%40flintt%2Freact-flint)](https://www.npmjs.com/package/@flintt/react-flint)
[![npm downloads](https://img.shields.io/npm/dm/@flintt%2Freact-flint)](https://www.npmjs.com/package/@flintt/react-flint)
[![CI](https://github.com/1xcoder-1/flint/actions/workflows/ci.yml/badge.svg)](https://github.com/1xcoder-1/flint/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-6b806c.svg)](LICENSE)

- [Get started](#quick-start)
- [Effects](#42-effects)
- [API](#api-at-a-glance)
- [Documentation source](apps/docs/README.md)
- [npm package](https://www.npmjs.com/package/@flintt/react-flint)

</div>

---

Flint snapshots an element, animates its pixels on a shared canvas, and leaves the real DOM in place. Use a single hook for exits and entrances, or choose a purpose-built component or gesture hook. No runtime dependencies beyond React and React DOM.

## Quick start

```bash
npm install @flintt/react-flint
```

```tsx
"use client";

import { useFlint } from "@flintt/react-flint";

export function Notice({ onDismiss }: { onDismiss: () => void }) {
  const { ref, flinting, flint } = useFlint<HTMLDivElement>();

  async function dismiss() {
    await flint({ preset: "dust", duration: 1200 });
    onDismiss();
  }

  return (
    <div ref={ref} style={{ opacity: flinting ? 0 : 1 }}>
      <p>Your changes have been saved.</p>
      <button type="button" disabled={flinting} onClick={() => void dismiss()}>
        Dismiss
      </button>
    </div>
  );
}
```

Attach the returned `ref` to the element to animate. Hide the original while grains fly, then update your React state after `flint()` resolves. Flint checks reduced-motion preferences when playback starts and safely skips the animation when requested.

> **Next.js:** Flint’s hooks and components run on the client. Put them in a Client Component with `"use client"`.

## 42 effects

| Category | Presets |
| --- | --- |
| **Exits** | `dust` · `sand` · `ember` · `pixel` · `vortex` · `shatter` · `stream` · `puff` · `shred` · `crush` · `ripple` · `crumble` · `sweep` · `evaporate` · `ash` · `glitch` · `frost` · `scatter` |
| **Entrances** | `gather` · `rain` · `print` · `sparkle` · `sink` · `unfold` · `bloom` · `dew` · `weave` · `tide` |
| **Gestures** | `snap` · `fling` · `charge` |
| **Special** | `morph` · `zap` · `iris` · `blinds` · `tunnel` · `phosphor` |
| **Casual** | `peel` · `melt` · `confetti` · `fizz` · `popcorn` |

Most presets can play in either direction. `morph` transforms between two captured views and uses `useFlintMorph`; the other presets run through `useFlint` or `FlintIn`.

## API at a glance

```tsx
import {
  FlintIn,
  useFlint,
  useFlintHold,
  useFlintMorph,
  useFlintPeel,
} from "@flintt/react-flint";
```

- **`useFlint()`** — returns `ref`, `flinting`, and `flint(options)`. Runs any supported preset on the attached element.
- **`<FlintIn preset="gather">`** — assembles its children on mount; set `play={false}` to control when it starts.
- **`useFlintHold()`** — pointer-hold interaction for the `charge` preset.
- **`useFlintPeel()`** — pointer-drag interaction for a paper-like peel.
- **`useFlintMorph()`** — morphs between two DOM elements.

Common `flint()` options include `preset`, `direction`, `duration`, `grain`, `origin`, `velocity`, `target`, `to`, `field`, `onArrive`, and `onDone`. Find all options, usage patterns, and TypeScript types in the [package README](packages/flint/README.md).

## Design notes

- **Canvas2D engine, small surface:** no animation or rendering dependencies; React and React DOM are peer dependencies.
- **DOM stays meaningful:** the source element remains mounted, preserving its text and semantics while the canvas overlay animates.
- **Reduced motion:** the preference is checked at playback time; skipped animations resolve without waiting.
- **SSR-friendly imports:** importing the package does not create a canvas or touch the DOM.
- **TypeScript:** public API and preset names are typed.

## Repository

This pnpm workspace contains the published library and its documentation app:

```text
packages/flint/   @flintt/react-flint package, tests, build and package README
apps/docs/        Next.js documentation site and interactive effect playgrounds
```

### Development

Requirements: Node.js 22 or later and pnpm (see the `packageManager` field in the root `package.json`).

```bash
pnpm install
pnpm --filter @flintt/react-flint test
pnpm --filter @flintt/react-flint typecheck
pnpm --filter @flintt/react-flint build
pnpm --filter docs typecheck
pnpm --filter docs dev
```

Before opening a pull request, run the package tests and build, plus the docs typecheck if you changed `apps/docs`.

## Documentation

The docs app contains the quickstart and accessibility guides, an effect catalogue, and live playgrounds with editable options and copyable examples. Start it locally with `pnpm --filter docs dev`; read [apps/docs/README.md](apps/docs/README.md) for details.

## License

[MIT](LICENSE) © Flint contributors.
