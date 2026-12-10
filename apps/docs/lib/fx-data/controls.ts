import { ATLAS, ENTRANCES, GRAIN, KNOB, MODES, naturalOf } from "./tables";
import type { FxSettings } from "./types";

/* ---------- per-variant control model ---------- */

export function durationDef(id: string, s: FxSettings): number {
  if (ENTRANCES.includes(id)) return 1200;
  if (id === "charge") return 900;
  // fling and melt have their own duration in the engine; the demo starts where the engine would land.
  if (id === "fling") return 800;
  if (id === "melt") return 1800;
  if (id === "morph") return 1100;
  if (id === "peel") return 1900;
  if (id === "shred") return 1300;
  if (id === "evaporate") return 1800;
  if (id === "zap") return 1100;
  if (id === "ripple") return 1400;
  if (id === "iris") return 1200;
  if (id === "confetti") return 1100;
  if (id === "blinds") return 1100;
  if (id === "fizz") return 1000;
  if (id === "glitch") return 900;
  if (id === "frost") return 1900;
  if (id === "phosphor") return 1000;
  if (id === "tunnel") return 1400;
  if (id === "popcorn") return 1300;
  return 1500;
}

/** Which controls a variant shows for the current state. */
export function caps(id: string, s: FxSettings) {
  const hook = id === "charge" || id === "morph" || s.mode === "scrub";
  // FlintIn only ever plays an entrance, so the component driver has no direction to choose.
  const comp = s.driver === "component";
  return {
    driver: ENTRANCES.includes(id),
    origin: (ATLAS.includes(id) || id === "shatter") && !hook && id !== "blinds",
    direction: !hook && !comp,
    field: ATLAS.includes(id) && !hook && id !== "peel",
    grain: id !== "shatter",
    fling: id === "fling",
    knob: KNOB[id] && (!KNOB[id].when || KNOB[id].when(s)) ? KNOB[id] : null,
    mode: MODES[id] ?? null,
    reverse: id !== "charge" && !comp,
  };
}

export function defaultsFor(id: string): FxSettings {
  const s: FxSettings = {
    mode: MODES[id]?.def ?? null,
    // An entrance opens on its component driver, so the live demo exercises FlintIn itself and not
    // only the hook path that every entrance page used to share.
    driver: ENTRANCES.includes(id) ? "component" : "hook",
    origin: id === "peel" ? "bottom" : id === "snap" || id === "shatter" || id === "ripple" || id === "iris"
      || id === "tunnel" || id === "phosphor"
      ? "touch"
      : id === "confetti" ? "bottom" : "auto",
    direction: naturalOf(id) as "out" | "in",
    field: false,
    grain: GRAIN[id] ?? 3,
    fling: 1,
    knob: KNOB[id]?.def ?? null,
    haptics: !ENTRANCES.includes(id),
    duration: 1500,
  };
  s.duration = durationDef(id, s);
  return s;
}

export function hintFor(id: string, s: FxSettings): string {
  if (ENTRANCES.includes(id) && s.driver === "component") return "FlintIn runs on mount; press Play to mount it again";
  if (id === "peel") return "Choose an edge, then press Play or tap the card";
  if (id === "charge") return "Press and hold the card, or press Play";
  if (s.mode === "scrub") return "Drag the card sideways, release past half to commit";
  if (id === "fling") return "Swipe the card, or press Play to use the velocity preset";
  if (id === "morph") return "Tap the card or press Play";
  if (id === "puff") return "Tap the card and watch it billow away";
  if (id === "shred") return "Tap the card to cut it into strips";
  if (id === "crush") return "Tap the card to press it flat";
  if (id === "zap") return "Tap the card to spark it out";
  if (id === "ripple") return "Tap the card where the stone should land";
  if (id === "crumble") return "Tap the card to break it apart";
  if (id === "sweep") return "Tap the card to let the gust take it";
  if (id === "evaporate") return "Tap the card to let it burn off";
  if (id === "iris") return "Tap the card where the aperture starts";
  if (id === "blinds") return "Tap the card to roll it shut";
  if (id === "confetti") return "Tap the card to burst it into confetti";
  if (id === "fizz") return "Tap the card to fizz it away";
  if (id === "ash") return "Tap the card to let it cool and fall";
  if (id === "glitch") return "Tap the card to break the frame";
  if (id === "frost") return "Tap the card to watch it freeze in";
  if (id === "scatter") return "Tap the card where it should burst";
  if (id === "tunnel") return "Tap the card where the vanishing point should be";
  if (id === "phosphor") return "Tap the card where the line should burn in";
  if (id === "popcorn") return "Tap the card to pop it away";
  if (caps(id, s).origin && s.origin === "touch") return "Tap the card where it should break";
  return "Tap the card or press Play";
}
