"use client";
import { useCallback, useRef, useState } from "react";
import { play, type BurstHandle } from "../grain/engine";
import { capture } from "../grain/kit";
import type { FlintOptions, UseFlintResult } from "./types";

/** The viewport box `stream` flies to: from `target`, or from the `to` element. */
export function flintTarget(options: FlintOptions) {
  if (options.target) return options.target;
  const box = options.to?.current;
  if (!box) return undefined;
  const r = box.getBoundingClientRect();
  return { x: r.left, y: r.top, width: r.width, height: r.height };
}

/**
 * Runs one of the 42 grain effects on any DOM element. Attach `ref` to the
 * view you want to take apart, hide it while `flinting` is true, then remove
 * it from your state after the returned promise resolves.
 *
 * For an entrance `flinting` clears the frame the last grain lands, not when the burst ends:
 * the real view comes back underneath the settled grains, so the canvas clearing shows a card
 * that is already there instead of a blank frame.
 *
 * The effect itself lives in the framework-free grain engine; this
 * hook only snapshots the node and drives the burst. Nothing touches the DOM
 * until `flint()` is called, so it is safe to import during SSR.
 */
export function useFlint<T extends HTMLElement = HTMLDivElement>(): UseFlintResult<T> {
  const ref = useRef<T | null>(null);
  const [flinting, setFlinting] = useState(false);
  const active = useRef<BurstHandle | null>(null);
  const seq = useRef(0);
  const latest = useRef<Promise<void>>(Promise.resolve());

  const run = useCallback(async (node: HTMLElement, id: number, options: FlintOptions) => {
    const { onDone, onArrive, to: _to, ...opts } = options;
    let shot: Awaited<ReturnType<typeof capture>>;
    try {
      shot = await capture(node);
    } catch {
      return; // nothing to draw; the caller's await still resolves
    }
    // A newer call started while we were capturing: let it own the burst.
    if (id !== seq.current) return latest.current;

    active.current?.cancel();
    active.current = null;
    const handle = play({
      ...shot,
      target: flintTarget(options),
      preset: opts.preset,
      grain: opts.grain,
      duration: opts.duration,
      direction: opts.direction,
      origin: opts.origin,
      velocity: opts.velocity,
      n: opts.n,
      field: opts.field,
      rows: opts.rows,
      hold: opts.hold,
      fixed: opts.fixed,
    });
    active.current = handle;
    setFlinting(true);
    // An entrance has every grain home before the burst is over, so bring the node back under the
    // finished mosaic. Clearing the canvas and showing the view in the same frame reads as a blink.
    await handle.settled;

    // Superseded mid-flight: the successor finishes the job and clears the state.
    if (id !== seq.current) return latest.current;
    setFlinting(false);
    onArrive?.();

    await handle.done;
    if (id !== seq.current) return latest.current;
    if (active.current === handle) active.current = null;
    onDone?.();
  }, []);

  const flint = useCallback((options: FlintOptions = {}): Promise<void> => {
    const node = ref.current;
    if (!node || typeof document === "undefined") return Promise.resolve();
    // A second call supersedes the first; the first resolves only when the last burst lands.
    const id = ++seq.current;
    const job = run(node, id, options);
    latest.current = job;
    return job;
  }, [run]);

  return {
    ref,
    flinting,
    flint,
    dissolving: flinting,
    dissolve: flint,
  };
}
