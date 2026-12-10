import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useFlint } from "../src/index";
import { VARIANTS, play } from "../src/grain/engine";
import { capture } from "../src/grain/kit";
import type { SwashPreset } from "../src/effects/types";

/*
 * The public path for every preset: hook, snapshot, engine handoff, resolution,
 * state cleanup. The engine is stood in for, so this proves useFlint still reaches
 * all 42 effects with the options it was handed, not how each one animates.
 */
vi.mock("../src/grain/kit", () => ({ capture: vi.fn(), reducedMotion: () => false }));
vi.mock("../src/grain/engine", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../src/grain/engine")>()),
  play: vi.fn(),
}));

const ids = Object.keys(VARIANTS) as SwashPreset[];
const shot = { w: 10, h: 10, bitmap: null } as never;
const tick = () => new Promise((r) => setTimeout(r, 0));

beforeEach(() => {
  vi.mocked(capture).mockReset().mockResolvedValue(shot);
  vi.mocked(play).mockReset().mockImplementation(() => ({
    done: Promise.resolve(),
    settled: Promise.resolve(),
    aux: { a0: 0, a1: 0 },
    set: vi.fn(),
    release: vi.fn(),
    cancel: vi.fn(),
  }) as never);
});

describe("every preset through the public hook", () => {
  it("still has exactly 42 presets on the engine", () => {
    expect(ids).toHaveLength(42);
  });

  it.each(ids)("%s reaches the engine from flint() and leaves no state behind", async (preset) => {
    const { result } = renderHook(() => useFlint<HTMLDivElement>());
    result.current.ref.current = document.createElement("div");

    await act(async () => { await result.current.flint({ preset, grain: 3, duration: 900 }); });

    expect(play, preset).toHaveBeenCalledTimes(1);
    expect(vi.mocked(play).mock.calls[0][0], preset).toMatchObject({ preset, grain: 3, duration: 900 });
    expect(result.current.flinting, preset).toBe(false);
  });

  it("passes the rest of the options through and fires the callbacks", async () => {
    const { result } = renderHook(() => useFlint<HTMLDivElement>());
    result.current.ref.current = document.createElement("div");
    const onDone = vi.fn();
    const onArrive = vi.fn();

    await act(async () => {
      await result.current.flint({ preset: "dust", direction: "in", origin: "top", onArrive, onDone });
    });

    expect(vi.mocked(play).mock.calls[0][0]).toMatchObject({ direction: "in", origin: "top" });
    expect(onArrive).toHaveBeenCalledTimes(1);
    expect(onDone).toHaveBeenCalledTimes(1);
    expect(result.current.flinting).toBe(false);
  });

  it("resolves and stays inert when nothing is attached", async () => {
    const { result } = renderHook(() => useFlint<HTMLDivElement>());

    await expect(result.current.flint({ preset: "dust" })).resolves.toBeUndefined();
    expect(play).not.toHaveBeenCalled();
    expect(result.current.flinting).toBe(false);
  });
});
