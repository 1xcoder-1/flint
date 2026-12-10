import { PKG } from "./tables";

/** The "Copy prompt" text, like upstream promptFor(). */
export function fxPrompt(id: string, title: string, desc: string, code: string): string {
  return `Implement the ${title} effect with ${PKG}, preset "${id}". ${desc}

${code}

Keep the state update after the await; reduced motion is handled by the library.`;
}
