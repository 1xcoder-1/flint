import { caps } from "./controls";
import { ENTRANCES, FLINGS, naturalOf, PKG } from "./tables";
import type { FxSettings } from "./types";

/* ---------- snippets: the code pane mirrors the current settings ---------- */

/** `flint({...})` option lines for the generic presets, upstream order. */
function optionEntries(id: string, s: FxSettings): [string, string][] {
  const c = caps(id, s);
  const entries: [string, string][] = [["preset", `'${id}'`]];
  if (c.grain) entries.push(["grain", `${s.grain}`]);
  entries.push(["duration", `${s.duration}`]);
  const touch = c.origin && s.origin === "touch";
  if (touch) entries.push(["origin", "{ x: e.nativeEvent.offsetX, y: e.nativeEvent.offsetY }"]);
  else if (c.origin && s.origin !== "auto") entries.push(["origin", `'${s.origin}'`]);
  if (c.direction && s.direction !== naturalOf(id)) entries.push(["direction", `'${s.direction}'`]);
  if (id === "fling") entries.push(["velocity", `{ x: ${FLINGS[s.fling].v.x}, y: ${FLINGS[s.fling].v.y} }`]);
  if (id === "stream" && s.direction === "out") {
    entries.push(["to", "binRef"]);
    entries.push(["onArrive", "() => bumpBadge()"]);
  }
  if (s.field) entries.push(["field", "'cascade'"]);
  if (c.knob && c.knob.key === "n") entries.push(["n", `[${s.knob}]`]);
  return entries;
}

/** Hook snippet for the current settings, in the @flintt/react-flint API. */
export function fxSnippet(id: string, s: FxSettings): string {
  if (id === "charge") {
    return `import { useFlintHold } from '${PKG}';

const { ref, pressHandlers, style } = useFlintHold({
  holdMs: ${s.knob},
  grain: ${s.grain},
  duration: ${s.duration},
  onCommit: () => remove(item.id),
});

<div ref={ref} {...pressHandlers} style={style}>
  <Card />
</div>`;
  }
  if (id === "morph") {
    return `import { useFlintMorph } from '${PKG}';

const { refA, refB, styleA, styleB, morph } = useFlintMorph();

// B is absolute over A, so the view you are not looking at is faded, never display: none.
<div>
  <div ref={refA} style={{ ...styleA, opacity: on ? 0 : 1 }}>{follow}</div>
  <div ref={refB} style={{ ...styleB, opacity: on ? 1 : 0 }}>{following}</div>
</div>

await morph({ grain: ${s.grain}, duration: ${s.duration} });                 // A becomes B
await morph({ grain: ${s.grain}, duration: ${s.duration}, reverse: true });  // and back`;
  }

  const entries = optionEntries(id, s);
  const touch = caps(id, s).origin && s.origin === "touch";

  // A touch origin only exists inside an event, and FlintIn has no event to read it from, so the
  // component driver cannot show this combination. Same rule as the full snippet.
  if (s.driver === "component" && ENTRANCES.includes(id) && !(caps(id, s).origin && s.origin === "touch")) {
    // Entrances on the component driver: the code pane shows the same mount-time play the demo runs.
    const attr = ([k, v]: [string, string]) =>
      (v.startsWith("'") ? `${k}="${v.slice(1, -1)}"` : `${k}={${v}}`);
    return `import { FlintIn } from '${PKG}';

<FlintIn
  ${entries.map(attr).join("\n  ")}
>
  <Card />
</FlintIn>`;
  }

  const lines = entries.map(([k, v]) => `  ${k}: ${v},`);
  const call = touch
    ? `const play = (e: React.MouseEvent) => flint({
${lines.join("\n")}
});`
    : `const play = () => flint({
${lines.join("\n")}
});`;
  // Declared above the markup that hands it to onClick: a const below the element sits in the
  // temporal dead zone the moment someone pastes the block into a component body.
  return `import { useFlint } from '${PKG}';

const { ref, flinting, flint } = useFlint();

${call}

<div ref={ref} style={{ opacity: flinting ? 0 : 1 }} onClick={play}>
  <Card />
</div>`;
}

/** The same settings as one copy-paste component. */
export function fxFullSnippet(id: string, s: FxSettings): string {
  const c = caps(id, s);
  if (id === "charge") {
    return `import { useState } from 'react';
import { useFlintHold } from '${PKG}';

export function HoldToDelete() {
  const [gone, setGone] = useState(false);
  const { ref, pressHandlers, style } = useFlintHold({
    holdMs: ${s.knob},
    grain: ${s.grain},
    duration: ${s.duration},
    onCommit: () => setGone(true),
  });

  return gone ? (
    <button onClick={() => setGone(false)}>Restore the project</button>
  ) : (
    <div ref={ref} {...pressHandlers} style={{ ...style, touchAction: 'none' }}>
      <p>Delete project</p>
      <small>Hold to confirm. This is final.</small>
    </div>
  );
}`;
  }
  if (id === "morph") {
    return `import { useState } from 'react';
import { useFlintMorph } from '${PKG}';

export function FollowButton() {
  const { refA, refB, styleA, styleB, morph } = useFlintMorph();
  const [following, setFollowing] = useState(false);

  // The spare view is faded, never display:none: capture() draws a node at its own opacity
  // of 0, so both snapshots are complete, and the swap only lands when the grains do.
  return (
    <div
      style={{ position: 'relative' }}
      onClick={() => void morph({ grain: ${s.grain}, duration: ${s.duration} }).then(() => setFollowing(!following))}
    >
      <div ref={refA} style={{ ...styleA, opacity: following ? 0 : 1 }}>Follow</div>
      <div ref={refB} style={{ ...styleB, opacity: following ? 1 : 0 }}>Following</div>
    </div>
  );
}`;
  }

  const entries = optionEntries(id, s);
  // Same rule as the short snippet: a touch origin needs the pointer event, so it is a
  // flint() call rather than a mount-time FlintIn.
  const inEntrance = s.direction === "in" && ENTRANCES.includes(id) && !(c.origin && s.origin === "touch");
  if (inEntrance) {
    const props = entries.map(([k, v]) =>
      (v.startsWith("'") ? `${k}="${v.slice(1, -1)}"` : `${k}={${v}}`));
    return `import { FlintIn } from '${PKG}';

export function EntranceDemo() {
  return (
    <FlintIn ${props.join(" ")}>
      <Card />
    </FlintIn>
  );
}`;
  }
  const lines = entries.map(([k, v]) => `      ${k}: ${v},`);
  const touch = c.origin && s.origin === "touch";
  return `import { useFlint } from '${PKG}';

export function ${id[0].toUpperCase()}${id.slice(1)}Demo() {
  const { ref, flinting, flint } = useFlint();

  const play = ${touch ? "(e: React.MouseEvent) =>" : "() =>"}
    void flint({
${lines.join("\n")}
    });

  return (
    <div
      ref={ref}
      style={{ opacity: flinting ? 0 : 1 }}
      onClick={${touch ? "play" : "() => void play()"}}
      role="button"
      tabIndex={0}
    >
      <Card />
    </div>
  );
}`;
}
