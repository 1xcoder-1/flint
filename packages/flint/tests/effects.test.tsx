import { renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { useFlint } from "../src/index";
import { VARIANTS } from "../src/grain/engine";

const PRESETS = [
  "dust", "sand", "ember", "pixel", "vortex", "shatter", "stream",
  "puff", "shred", "crush", "zap", "ripple",
  "crumble", "sweep", "evaporate",
  "ash", "glitch", "frost", "scatter",
  "gather", "rain", "print", "sparkle", "sink",
  "unfold", "bloom", "dew", "weave", "tide",
  "snap", "fling", "charge",
  "morph", "iris", "blinds", "tunnel", "phosphor",
  "peel", "melt", "confetti", "fizz", "popcorn",
];

describe("grain effects", () => {
  it("registers exactly the approved 42 presets", () => {
    expect(PRESETS).toHaveLength(42);
    expect(Object.keys(VARIANTS).sort()).toEqual([...PRESETS].sort());
  });

  it("exposes a useFlint hook with a stable API", () => {
    const { result } = renderHook(() => useFlint());
    expect(result.current.ref).toBeDefined();
    expect(result.current.flinting).toBe(false);
    expect(result.current.flint).toBeTypeOf("function");
    expect(Object.keys(result.current).sort()).toEqual(["flint", "flinting", "ref"]);
  });

  it("is a no-op when no element is attached", async () => {
    const { result } = renderHook(() => useFlint());
    await expect(result.current.flint({ preset: "dust" })).resolves.toBeUndefined();
    expect(result.current.flinting).toBe(false);
  });
});
