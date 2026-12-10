/**
 * Facts and generators for the effect variant pages: the same control model,
 * demo copy and code-as-you-tune snippets as the upstream dissolve web docs
 * (MIT, © 2026 Rayan Selmi), retargeted at the @flintt/react-flint API.
 * The implementation lives split across this folder — one module per concern:
 * types, tables, controls, stage-hints, glyph, snippets, prompt.
 */
export type { FxSettings } from "./types";
export { ORIGINS, FLINGS } from "./tables";
export { durationDef, caps, defaultsFor, hintFor } from "./controls";
export { STAGE_HINTS } from "./stage-hints";
export { glyphCells } from "./glyph";
export { fxSnippet, fxFullSnippet } from "./snippets";
export { fxPrompt } from "./prompt";
