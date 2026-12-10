/**
 * Shared shapes for the effect example data files.
 */
export type EffectOption = { name: string; type: string; def: string; desc: string };
export type EffectPractice = { kind: "do" | "dont"; text: string };

export type EffectExample = {
  group: string;
  slug: string;
  name: string;
  tagline: string;
  options: EffectOption[];
  practices: EffectPractice[];
};
