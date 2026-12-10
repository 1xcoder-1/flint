# @flintt/react-flint

Flint provides 42 tactile grain effects for React on a shared Canvas2D engine. Dissolve an element into dust, pour it out as sand, blow it into embers, or assemble it with an entrance. The package has no runtime dependencies; React and React DOM are peer dependencies.

```bash
npm install @flintt/react-flint    # or: pnpm add @flintt/react-flint, bun add @flintt/react-flint, deno add npm:@flintt/react-flint
```

Flint supports React and React DOM `>=18.0.0`. The ESM and CJS bundles include a `"use client"` boundary. Use the hooks in client components.

- Documentation and interactive playgrounds: [flint repository](https://github.com/1xcoder-1/flint/tree/main/apps/docs)
- Source code: [github.com/1xcoder-1/flint](https://github.com/1xcoder-1/flint)
- Issues and feature requests: [GitHub Issues](https://github.com/1xcoder-1/flint/issues)
- Package: [npmjs.com/package/@flintt/react-flint](https://www.npmjs.com/package/@flintt/react-flint)

## Quickstart

```tsx
"use client";

import { useFlint } from "@flintt/react-flint";

type MailRowProps = {
  mail: { id: string; subject: string };
  onRemove: (id: string) => void;
};

export function MailRow({ mail, onRemove }: MailRowProps) {
  const { ref, flinting, flint } = useFlint<HTMLButtonElement>();

  const remove = async () => {
    await flint({ preset: "dust", grain: 3, duration: 1500 });
    onRemove(mail.id);
  };

  return (
    <button
      type="button"
      ref={ref}
      disabled={flinting}
      style={{ opacity: flinting ? 0 : 1 }}
      onClick={() => void remove()}
    >
      {mail.subject}
    </button>
  );
}
```

`flint()` snapshots the element attached to `ref`, runs the effect on a fixed canvas overlay, and resolves when the burst finishes. Hide the original while `flinting` is true, then update state after the `await`. With reduced motion enabled at playback time, the flight is skipped and the promise resolves without waiting for an animation.

## The forty-two effects

| Group | Presets | What they do |
| --- | --- | --- |
| Exits | `dust` `sand` `ember` `pixel` `vortex` `shatter` `stream` `puff` `shred` `crush` `ripple` `crumble` `sweep` `evaporate` `ash` `glitch` `frost` `scatter` | Drift, pour, rise, collapse, spiral, break, fly to a target, billow away, shred into strips, press flat, ripple out, tumble in chunks, gust away, thin into mist, cool into falling ash, tear into corrupt columns, freeze inward from the edges, or fly apart in every direction. |
| Entrances | `gather` `rain` `print` `sparkle` `sink` `unfold` `bloom` `dew` `weave` `tide` | Assemble from a cloud, settle from above, print line by line, twinkle in, float up, unfold from a crease, swell from the centre, condense bead by bead, weave row against row, or arrive on a long swell. |
| Gestures | `snap` `fling` `charge` | Burst from a point, follow swipe velocity, or build while held. |
| Special | `morph` `zap` `iris` `blinds` `tunnel` `phosphor` | Turn one captured view into another, spark out in stepped scan lines, close a ring from the touch point, roll up slat by slat, drop through the view and rush it back, or collapse to a CRT's last bright line. `morph` is the one preset `flint()` does not run: it needs two views, so it lives on `useFlintMorph`. |
| Casual | `peel` `melt` `confetti` `fizz` `popcorn` | Peel a paper-like corner, flow downward in wax-like drips, burst into confetti, fizz upward, or pop on random beats and fall. |

## Public API

| Export | Kind | Behavior |
| --- | --- | --- |
| `useFlint` | hook | Returns `ref`, `flinting`, and `flint(options?)`. Runs any preset on the attached element. |
| `FlintIn` | component | Wraps children and plays a grain entrance on mount. Defaults to `preset: "gather"`. |
| `useFlintHold` | hook | Returns `ref`, `pressHandlers`, and `style` for the `charge` preset. |
| `useFlintMorph` | hook | Returns `refA`, `refB`, `styleA`, `styleB`, and `morph(options?)`. |
| `useFlintPeel` | hook | Returns `ref`, `gesture`, `peeling`, and `style` for pointer-driven peeling. The `style` already fades the view out while its flap is in the air, so spread it. |

Public types are `FlintOptions`, `FlintInProps`, `UseFlintHoldOptions`, `UseFlintPeelOptions`, `SwashPreset`, `SwashOrigin`, `SwashPoint`, `SwashBox`, and `UseFlintResult`.

### Entrance handover

An entrance is whole the frame its last grain lands, which is before the burst is over. `flinting` clears and `onArrive` fires at that moment, so the real element returns underneath the settled grains instead of appearing after the canvas clears. `flint()` still resolves at the end of the burst, and `onDone` fires there.

An exit has the opposite problem: the timeline of a preset is usually longer than the flight, so the last grain is gone well before `duration` is up and the burst would idle on an empty canvas. The runner ends a straight exit the frame its last grain fades, so `done` and `onDone` arrive with the view actually clear. `duration` is still the scale the flight is measured against; it just no longer promises dead time at the end.

### Gesture wrapper options

| Hook | Options | Defaults |
| --- | --- | --- |
| `useFlintHold` | `holdMs`, `grain`, `duration`, `onCommit` | `1200`, `3`, `900`, none |
| `useFlintPeel` | `threshold`, `grain`, `duration`, `onCommit` | `0.4`, `3`, `700`, none |
| `useFlintMorph` | `morph({ grain, duration, reverse })` | `4`, `1100`, `false` |

`onCommit` runs when a hold passes `holdMs` or a peel passes its distance threshold. It does not wait for the final fly-off animation. Peel input should spread both returned values onto the same element:

```tsx
const peel = useFlintPeel({ onCommit: onRemove });

<div ref={peel.ref} {...peel.gesture} style={{ ...peel.style }}>
  <Sticker />
</div>
```

## `FlintOptions`

| Option | Type | Default | Notes |
| --- | --- | --- | --- |
| `preset` | `SwashPreset` | `"dust"` | Selects the effect. `FlintIn` defaults to `"gather"`. |
| `grain` | `number` | per preset | Grain size in CSS pixels, rounded up to the nearest whole device pixel. Generic bursts raise it automatically to target a 5,000-grain ceiling. |
| `duration` | `number` | preset-specific | Most presets use `1500`; `fling` derives `700–1500` from velocity, `peel` uses `1900`, and `melt` uses `1800`. |
| `direction` | `"in" \| "out"` | preset's natural direction | Reverses presets with one natural direction. `iris`, `ripple` and `stream` are written both ways, and played `"in"` they hand the view back early like an entrance. `FlintIn` always plays `"in"`. |
| `origin` | `SwashOrigin` | preset's natural order | Sets the delay origin for ordered effects. Focus point for `iris`, `ripple`, `scatter`, `snap`, `shatter` and `tunnel`, the line `phosphor` collapses the picture onto, the point `charge` heats out from. `blinds`, `melt` and `peel` ignore it: their own geometry is the effect. |
| `velocity` | `SwashPoint` | none | Swipe velocity in px/s for `fling`; `shatter` adds 30% of it to shard launch velocity. |
| `target` | `SwashBox` | none | Viewport box for `stream`. Without a target, it aims at the bottom center of the viewport. |
| `to` | `RefObject<HTMLElement \| null>` | none | Element target for `stream`; measured when `flint()` runs. |
| `onArrive` | `() => void` | none | Called when the view is whole: the frame the last grain lands, which for `stream` is when the grains land in `to`. |
| `n` | `number[]` | preset default | First value is the preset's own knob: `snap` push, `shatter` shard target, `zap` flicker, `blinds` row stagger, `tunnel` return depth, `phosphor` glow, `ripple` crest, `confetti` spread, `popcorn` pop, `glitch` jump, `scatter` throw, `evaporate` drift, `unfold` crease, `charge` burst force. `peel` uses it as a gesture argument, not a knob: `[1, x, y]` folds at the point `x, y` instead of the bottom-right corner, which is what `useFlintPeel` sends. |
| `field` | `"cascade"` | none | Replaces native timing with a diagonal delay field, including the radial delay an `origin` would set and the row stagger `blinds` tunes with `n`. |
| `rows` | `number[]` | none | Local Y boundaries used by `field: "cascade"`. |
| `hold` | `boolean` | `false` | Holds progress for gesture-driven presets. `useFlint` does not expose the release handle; the gesture wrappers manage it. |
| `fixed` | `boolean` | `false` | Keeps grains stationary when the page scrolls. |
| `onDone` | `() => void` | none | Called when the burst is over and the overlay canvas is clear. |

## Old dissolve names

The effects were called dissolve effects until the library was named Flint. Every old export is still available and behaves identically, so code written against those names keeps working. New code should use the Flint names: the old ones carry `@deprecated`, which puts a strikethrough and a hint in the editor.

| Old name | Current name |
| --- | --- |
| `useDissolve` | `useFlint` |
| `DissolveIn`, `DissolveInProps` | `FlintIn`, `FlintInProps` |
| `useDissolveHold` | `useFlintHold` |
| `useDissolveMorph` | `useFlintMorph` |
| `useDissolvePeel` | `useFlintPeel` |
| `DissolveOptions` | `FlintOptions` |
| `UseDissolveResult` | `UseFlintResult` |
| `dissolve(options?)` | `flint(options?)` |
| `dissolving` | `flinting` |

`dissolve` and `dissolving` are the two names that come off a hook result rather than an import:

```diff
- const { ref, dissolving, dissolve } = useDissolve();
+ const { ref, flinting, flint } = useFlint();
```

The prose words dissolve, sand and ember are still what the effects do, so they stay in the docs as descriptions. Only the identifiers changed.

## Accessibility and rendering

- Reduced motion is checked when a burst starts. The grain flight is skipped and returned promises resolve without waiting for an animation.
- No canvas or DOM overlay is created at import. Server rendering emits the real markup.
- The overlay canvas is `aria-hidden` and ignores pointer events. The original element stays in the DOM, preserving text and semantics while grains are drawn.
- Snapshots capture backgrounds, borders, text, images, canvases, and inline SVG. Shadows, gradients, and pseudo-elements are not captured.

## Docs

Every effect has a live playground with tunable options and copy-paste code in the [Flint documentation](https://github.com/1xcoder-1/flint/tree/main/apps/docs), under `/docs/effects`. The entrances also run through `FlintIn` itself there, under the **Entrance driver** control.

## License

MIT
