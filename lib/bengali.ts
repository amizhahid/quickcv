/** Shared Bengali script helpers usable in both server (PDF) and client (preview) code. */

const BENGALI_RE = /[\u0980-\u09FF\u0964-\u0965\u200C\u200D]/;

export function containsBengali(text: string): boolean {
  return BENGALI_RE.test(text);
}

type ScriptRun = { kind: "bengali" | "latin"; text: string };

/**
 * Split mixed text into Bengali / Latin runs so each run can use a font that
 * actually encodes it. Whitespace sticks to the preceding run so mixed lines
 * like "ঢাকা · React/TypeScript · ২০২৬" keep their order and spacing.
 */
export function splitScriptRuns(text: string): ScriptRun[] {
  const runs: ScriptRun[] = [];
  for (const ch of text) {
    const kind = containsBengali(ch) ? "bengali" : "latin";
    const last = runs[runs.length - 1];
    if (last && last.kind === kind) last.text += ch;
    else runs.push({ kind, text: ch });
  }
  const merged: ScriptRun[] = [];
  for (const run of runs) {
    if (/^\s+$/.test(run.text) && merged.length > 0) merged[merged.length - 1].text += run.text;
    else merged.push({ ...run });
  }
  return merged;
}
