import { act, renderHook, render } from "@testing-library/react";
import { StrictMode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { FlintIn, useFlint, useFlintHold, useFlintPeel } from "../src/index";
import { play } from "../src/grain/engine";
import { capture } from "../src/grain/kit";

/*
 * The engine needs a real canvas, so these tests stand it in: capture resolves
 * on demand, and every play() returns a handle whose done resolves when the
 * test says so. That lets us check the ordering rules, not the pixels.
 */
vi.mock("../src/grain/kit", () => ({ capture: vi.fn(), reducedMotion: () => false }));
vi.mock("../src/grain/engine", () => ({ play: vi.fn() }));

type Fake = {
  done: Promise<void>; settled: Promise<void>;
  finish: () => void; settle: () => void;
  release: ReturnType<typeof vi.fn>; cancel: ReturnType<typeof vi.fn>; aux: { a0: number; a1: number };
};
const bursts: Fake[] = [];
const shot = { w: 10, h: 10, bitmap: null } as never;

function fakeBurst(): Fake {
  let end!: () => void, land!: () => void;
  const done = new Promise<void>((r) => (end = r));
  const settled = new Promise<void>((r) => (land = r));
  // A real burst settles no later than it finishes, so finish covers both.
  const over = () => { land(); end(); };
  const b: Fake = { done, settled, finish: over, settle: land, release: vi.fn(), cancel: vi.fn(over), aux: { a0: 0, a1: 0 } };
  bursts.push(b);
  return b;
}

const node = () => document.createElement("div");
const tick = () => new Promise((r) => setTimeout(r, 0));

beforeEach(() => {
  vi.unstubAllGlobals();
  bursts.length = 0;
  vi.mocked(capture).mockReset().mockResolvedValue(shot);
  vi.mocked(play).mockReset().mockImplementation(() => fakeBurst() as never);
});

describe("useFlint", () => {
  it("keeps flinting true until the latest burst lands, even if an older one is superseded", async () => {
    const { result } = renderHook(() => useFlint());
    (result.current.ref as { current: HTMLElement | null }).current = node();

    let first!: Promise<void>, second!: Promise<void>;
    act(() => { first = result.current.flint({ preset: "dust" }); });
    await act(async () => { await tick(); await tick(); });
    expect(bursts).toHaveLength(1);
    act(() => { second = result.current.flint({ preset: "sand" }); });
    await act(async () => { await tick(); await tick(); });

    expect(bursts).toHaveLength(2);
    expect(bursts[0].cancel).toHaveBeenCalled();
    expect(result.current.flinting).toBe(true);

    // The superseded call must not clear the state while the second burst is still flying.
    await act(async () => { bursts[0].finish(); await tick(); });
    expect(result.current.flinting).toBe(true);
    let firstSettled = false;
    void first.then(() => { firstSettled = true; });
    await act(async () => { await tick(); });
    expect(firstSettled).toBe(false);

    await act(async () => { bursts[1].finish(); await second; await first; await tick(); });
    expect(result.current.flinting).toBe(false);
    expect(firstSettled).toBe(true);
  });

  it("resolves without drawing when no element is attached", async () => {
    const { result } = renderHook(() => useFlint());
    await expect(result.current.flint({ preset: "dust" })).resolves.toBeUndefined();
    expect(play).not.toHaveBeenCalled();
  });
});

describe("useFlintHold", () => {
  it("does not get stuck when the press is released before the snapshot is ready", async () => {
    let resolveCapture!: (v: unknown) => void;
    vi.mocked(capture).mockReturnValueOnce(new Promise((r) => (resolveCapture = r)) as never);
    const onCommit = vi.fn();
    const { result } = renderHook(() => useFlintHold({ holdMs: 100, onCommit }));
    (result.current.ref as { current: HTMLElement | null }).current = node();
    const e = { pointerId: 1, currentTarget: { setPointerCapture: () => {} } } as never;

    act(() => result.current.pressHandlers.onPointerDown(e));
    act(() => result.current.pressHandlers.onPointerUp());
    await act(async () => { resolveCapture(shot); await tick(); });

    expect(bursts).toHaveLength(1);
    expect(bursts[0].release).toHaveBeenCalled();
    expect(onCommit).not.toHaveBeenCalled(); // released at ~0ms, below holdMs
  });

  it("releases a burst that is still charging on pointer up", async () => {
    const onCommit = vi.fn();
    const { result } = renderHook(() => useFlintHold({ holdMs: 0, onCommit }));
    (result.current.ref as { current: HTMLElement | null }).current = node();
    const e = { pointerId: 1, currentTarget: { setPointerCapture: () => {} } } as never;

    act(() => result.current.pressHandlers.onPointerDown(e));
    await act(async () => { await tick(); });
    act(() => result.current.pressHandlers.onPointerUp());

    expect(bursts[0].release).toHaveBeenCalled();
    expect(onCommit).toHaveBeenCalledTimes(1);
  });

  it("feeds the charge amount while the press lasts, so the view heats up", async () => {
    const now = vi.spyOn(performance, "now").mockReturnValue(1000);
    // jsdom runs rAF on its own ~16ms clock, so the wobble loop would never reach the
    // assertions. Take the frames in hand instead: the loop re-arms on every call.
    let frame: FrameRequestCallback | null = null;
    vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => { frame = cb; return 1; });
    const { result } = renderHook(() => useFlintHold({ holdMs: 200 }));
    (result.current.ref as { current: HTMLElement | null }).current = node();
    const e = { pointerId: 1, currentTarget: { setPointerCapture: () => {} } } as never;

    act(() => result.current.pressHandlers.onPointerDown(e));
    await act(async () => { await tick(); });
    expect(bursts[0].aux.a0).toBe(0);
    expect(frame).toBeTypeOf("function");

    // Halfway into the hold the charge is halfway, without any progress on the clock yet.
    vi.mocked(performance.now).mockReturnValue(1100);
    act(() => frame?.(1100));
    expect(bursts[0].aux.a0).toBeCloseTo(0.5, 2);
    expect(bursts[0].aux.a1).toBeCloseTo(100, 2);

    vi.mocked(performance.now).mockReturnValue(1200);
    act(() => result.current.pressHandlers.onPointerUp());
    expect(bursts[0].aux.a0).toBe(1);
    expect(bursts[0].release).toHaveBeenCalled();
    now.mockRestore();
    vi.unstubAllGlobals();
  });

  it("drops the burst and its loop when the press is cancelled or unmounted", async () => {
    const { result, unmount } = renderHook(() => useFlintHold({ holdMs: 100 }));
    (result.current.ref as { current: HTMLElement | null }).current = node();
    const e = { pointerId: 1, currentTarget: { setPointerCapture: () => {} } } as never;

    act(() => result.current.pressHandlers.onPointerDown(e));
    await act(async () => { await tick(); });
    act(() => result.current.pressHandlers.onPointerCancel());
    expect(bursts[0].cancel).toHaveBeenCalled();
    expect(bursts[0].release).not.toHaveBeenCalled();

    act(() => result.current.pressHandlers.onPointerDown(e));
    await act(async () => { await tick(); });
    unmount();
    expect(bursts[1].cancel).toHaveBeenCalled();
  });
});

describe("useFlintPeel", () => {
  const box = (left: number, top: number) => ({ pointerId: 1, clientX: left, clientY: top, currentTarget: { setPointerCapture: () => {} } }) as never;
  const at = (x: number, y: number) => ({ clientX: x, clientY: y }) as never;

  function mount() {
    const onCommit = vi.fn();
    const { result } = renderHook(() => useFlintPeel({ threshold: 0.4, onCommit }));
    const node = document.createElement("div");
    // 100 x 100 box at the origin: the centre is (50, 50), the commit limit 40.
    node.getBoundingClientRect = () => ({ left: 0, top: 0, width: 100, height: 100, right: 100, bottom: 100, x: 0, y: 0, toJSON: () => ({}) }) as DOMRect;
    (result.current.ref as { current: HTMLElement | null }).current = node;
    return { result, onCommit };
  }

  it("preserves a fast mouse drag and release while the snapshot is pending", async () => {
    let resolveCapture!: (value: unknown) => void;
    vi.mocked(capture).mockReturnValueOnce(new Promise((resolve) => { resolveCapture = resolve; }) as never);
    const { result, onCommit } = mount();

    act(() => result.current.gesture.onPointerDown(box(90, 10)));
    act(() => result.current.gesture.onPointerMove(at(20, 80)));
    act(() => result.current.gesture.onPointerUp(at(20, 80)));
    expect(play).not.toHaveBeenCalled();

    await act(async () => { resolveCapture(shot); await tick(); });
    expect(play).toHaveBeenCalledTimes(1);
    expect(bursts[0].release).toHaveBeenCalledTimes(1);
    expect(bursts[0].cancel).not.toHaveBeenCalled();
    expect(onCommit).toHaveBeenCalledTimes(1);
  });

  it("keeps a peel committed after the pull crosses threshold and returns", async () => {
    const { result, onCommit } = mount();
    act(() => result.current.gesture.onPointerDown(box(90, 10)));
    await act(async () => { await tick(); });

    act(() => result.current.gesture.onPointerMove(at(20, 80)));
    act(() => result.current.gesture.onPointerMove(at(89, 11)));
    act(() => result.current.gesture.onPointerUp(at(89, 11)));

    expect(bursts[0].release).toHaveBeenCalledTimes(1);
    expect(bursts[0].cancel).not.toHaveBeenCalled();
    expect(onCommit).toHaveBeenCalledTimes(1);
  });

  it("restores the sticker after the peel settles under StrictMode", async () => {
    const { result } = renderHook(() => useFlintPeel(), { wrapper: StrictMode });
    (result.current.ref as { current: HTMLElement | null }).current = node();

    act(() => result.current.gesture.onPointerDown(box(90, 10)));
    await act(async () => { await tick(); });
    act(() => result.current.gesture.onPointerMove(at(20, 80)));
    act(() => result.current.gesture.onPointerUp());
    expect(result.current.style.opacity).toBe(0);

    await act(async () => { bursts[0].finish(); await tick(); });
    expect(result.current.style.opacity).toBe(1);
  });

  it("switches the engine into hand mode with the grab point as its anchor", async () => {
    const { result } = mount();
    act(() => result.current.gesture.onPointerDown(box(90, 10)));
    await act(async () => { await tick(); });
    expect(vi.mocked(play).mock.calls[0][0]).toMatchObject({ preset: "peel", n: [1, 90, 10] });
    // The crease starts under the finger: anchor and pulled point on one pixel means nothing peeled.
    expect(bursts[0].aux).toMatchObject({ a0: 90, a1: 10 });
  });

  it("opens the fold as the pull grows, in the element's own coordinates", async () => {
    const { result } = mount();
    act(() => result.current.gesture.onPointerDown(box(90, 10)));
    await act(async () => { await tick(); });
    expect(result.current.style.opacity).toBe(0); // the mosaic owns the view while the flap is in the air

    // A short pull opens a fold that still sits inside the near half of the card; the raw pointer is
    // never fed to the engine, which would plant the crease in the middle on the first frame.
    act(() => result.current.gesture.onPointerMove(at(84, 16)));
    const short = { ...bursts[0].aux };
    expect(short.a0).toBeLessThan(90);
    expect(short.a0).toBeGreaterThan(50);
    expect(short.a1).toBeGreaterThan(10);
    expect(short.a1).toBeLessThan(50);

    // A pull to the commit distance carries the crease across the centre, so the flap is free.
    act(() => result.current.gesture.onPointerMove(at(60, 40)));
    expect(bursts[0].aux.a0).toBeLessThan(50);
    expect(bursts[0].aux.a1).toBeGreaterThan(50);
  });

  it("commits past the threshold distance from the grab point and cancels below it", async () => {
    const far = mount();
    act(() => far.result.current.gesture.onPointerDown(box(90, 10)));
    await act(async () => { await tick(); });
    act(() => far.result.current.gesture.onPointerMove(at(20, 80)));
    act(() => far.result.current.gesture.onPointerUp());
    expect(bursts[0].release).toHaveBeenCalled();
    expect(far.onCommit).toHaveBeenCalledTimes(1);

    const near = mount();
    act(() => near.result.current.gesture.onPointerDown(box(50, 50)));
    await act(async () => { await tick(); });
    act(() => near.result.current.gesture.onPointerMove(at(56, 54)));
    expect(bursts[1].release).not.toHaveBeenCalled();
    act(() => near.result.current.gesture.onPointerUp());
    expect(bursts[1].cancel).toHaveBeenCalled();
    expect(near.onCommit).not.toHaveBeenCalled();
    // A peel that springs back hands the view back with the burst, or the card stays invisible.
    await act(async () => { await tick(); });
    expect(near.result.current.style.opacity).toBe(1);
  });
});

describe("FlintIn", () => {
  it("plays its entrance once under StrictMode's double mount", async () => {
    render(<StrictMode><FlintIn preset="gather">assembled</FlintIn></StrictMode>);
    await act(async () => { await tick(); await tick(); });
    expect(play).toHaveBeenCalledTimes(1);
    expect(vi.mocked(play).mock.calls[0][0]).toMatchObject({ preset: "gather", direction: "in" });
  });

  it("keeps the finished view hidden until the grains land", async () => {
    let arrived = 0;
    const { container } = render(<FlintIn preset="gather" onArrive={() => arrived++}>assembled</FlintIn>);
    const el = container.firstChild as HTMLElement;
    await act(async () => { await tick(); });
    expect(el.style.visibility).toBe("hidden");
    expect(arrived).toBe(0);
    await act(async () => { bursts[bursts.length - 1].finish(); await tick(); });
    expect(el.style.visibility).toBe("");
    expect(arrived).toBe(1);
  });

  it("hands the view back under the settled mosaic, not after the canvas clears", async () => {
    let arrived = 0, doneAfter = 0;
    const { container } = render(
      <FlintIn preset="gather" onArrive={() => arrived++} onDone={() => doneAfter++}>assembled</FlintIn>,
    );
    const el = container.firstChild as HTMLElement;
    await act(async () => { await tick(); });
    const burst = bursts[bursts.length - 1];
    expect(el.style.visibility).toBe("hidden");

    // Every grain is home, the burst is still drawing: the node must come back now so the canvas
    // has nothing left to reveal when it clears.
    await act(async () => { burst.settle(); await tick(); });
    expect(el.style.visibility).toBe("");
    expect(arrived).toBe(1);
    expect(doneAfter).toBe(0);

    await act(async () => { burst.finish(); await tick(); });
    expect(doneAfter).toBe(1);
  });
});
