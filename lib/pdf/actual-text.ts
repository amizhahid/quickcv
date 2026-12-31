import { AsyncLocalStorage } from "node:async_hooks";
import { createRequire } from "node:module";
import PDFDocument from "pdfkit";

/**
 * Logical-order text extraction for shaped Bengali glyphs.
 *
 * fontkit lays out Bengali in visual glyph order: pre-base matras come before
 * their consonant, reph/ya-phala reorder, and ligatures like টি carry visual
 * code points. The page looks right, but PDF text extraction returns
 * "রািহম" instead of "রাহিম".
 *
 * PDFKit supports marked-content /ActualText, which viewers/extractors use
 * instead of the glyph stream. Poppler mishandles small ActualText spans (each
 * becomes a detached zero-size word), so we wrap one complete rendered line at
 * a time. That needs two deterministic render passes: collect the logical text
 * of each run and its device position, group runs into lines, then replay the
 * render with one /Span << /ActualText (line) >> around each line. Each line
 * gets a distinct descending ActualText y in content order so plain pdftotext
 * keeps the document reading order for equal-baseline columns.
 */

type GlyphTextTag = {
  id: number;
  text: string;
  count: number;
};

const GLYPH_TEXT_TAG = Symbol("quickcv.glyphText");

type FontkitGlyph = {
  id: number;
  codePoints?: number[];
  advanceWidth: number;
  [GLYPH_TEXT_TAG]?: GlyphTextTag;
};

type LayoutRun = {
  glyphs?: FontkitGlyph[];
};

export type LayoutFont = {
  layout: (string: string, ...rest: unknown[]) => LayoutRun;
};

let nextTokenId = 1;
let hooked = false;

const sameGlyphs = (a: FontkitGlyph[], b: FontkitGlyph[]): boolean => {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i += 1) {
    if (a[i].id !== b[i].id) return false;
    const ac = a[i].codePoints || [];
    const bc = b[i].codePoints || [];
    if (ac.length !== bc.length || ac.some((cp, index) => cp !== bc[index])) return false;
  }
  return true;
};

/**
 * Wrap a fontkit font's `layout()` so its glyphs remember their logical
 * token. If per-token shaping ever differs from whole-run shaping (e.g. a
 * cross-word feature), the run is left untagged rather than risking wrong text.
 */
export function tagFontGlyphsForExtraction(font: LayoutFont): void {
  if (Object.prototype.hasOwnProperty.call(font, "layout")) return;
  const originalLayout = font.layout.bind(font);

  font.layout = (string: string, ...rest: unknown[]) => {
    const run = originalLayout(string, ...rest);
    const glyphs = run?.glyphs;
    if (typeof string !== "string" || !string || !glyphs?.length) return run;

    const tokens = string.match(/\s+|\S+/gu);
    if (!tokens?.length) return run;

    const segments = tokens.map((text) => ({
      text,
      glyphs: originalLayout(text, ...rest)?.glyphs || [],
    }));
    const flattened = segments.flatMap((segment) => segment.glyphs);
    if (!sameGlyphs(flattened, glyphs)) return run;

    // fontkit reuses the same Glyph instance for repeated glyphs (e.g. two
    // র), so tags must live on per-run clones rather than shared glyph objects.
    const cloned = glyphs.map((glyph) =>
      Object.assign(Object.create(Object.getPrototypeOf(glyph) as object), glyph),
    ) as FontkitGlyph[];
    let glyphIndex = 0;
    for (const segment of segments) {
      const tag: GlyphTextTag = {
        id: nextTokenId++,
        text: segment.text,
        count: segment.glyphs.length,
      };
      for (let i = 0; i < segment.glyphs.length; i += 1) {
        Object.defineProperty(cloned[glyphIndex++], GLYPH_TEXT_TAG, {
          value: tag,
          configurable: true,
        });
      }
    }
    return { ...run, glyphs: cloned };
  };
}

/* The glyph emitter below mirrors @react-pdf/render's default text renderer,
 * because defining `doc.glyphs` replaces that default for every run. */

const number = (n: number): number => {
  if (n > -1e21 && n < 1e21) return Math.round(n * 1e6) / 1e6;
  throw new Error(`unsupported number: ${n}`);
};

type RenderGlyph = {
  id: number;
  codePoints?: number[];
  advanceWidth: number;
};

type RenderFont = {
  subset?: { includeGlyph: (id: number) => number };
  widths: Record<number, number>;
  unicode: Record<number, number[] | undefined>;
  scale: number;
  id: string;
  ref: () => unknown;
};

type RenderPosition = {
  xAdvance: number;
  yAdvance: number;
  xOffset: number;
  yOffset: number;
  advanceWidth: number;
};

type RenderCtx = {
  _font: RenderFont;
  _fontSize: number;
  _ctm?: number[];
  page: { height: number; fonts: Record<string, unknown> };
  save: () => void;
  restore: () => void;
  transform: (a: number, b: number, c: number, d: number, e: number, f: number) => void;
  addContent: (content: string) => void;
  markContent: (tag: string, options?: { actual?: string }) => void;
  endMarkedContent: () => void;
};

const encodeGlyphs = (font: RenderFont, glyphs: RenderGlyph[]): string[] => {
  const encoded: string[] = [];
  if (font.subset) {
    for (const glyph of glyphs) {
      const gid = font.subset.includeGlyph(glyph.id);
      encoded.push(`0000${gid.toString(16)}`.slice(-4));
      if (font.widths[gid] == null) font.widths[gid] = glyph.advanceWidth * font.scale;
      if (font.unicode[gid] == null) font.unicode[gid] = glyph.codePoints;
    }
    return encoded;
  }
  for (const glyph of glyphs) {
    encoded.push(`00${glyph.id.toString(16)}`.slice(-2));
  }
  return encoded;
};

const renderDefaultGlyphs = (
  ctx: RenderCtx,
  glyphs: RenderGlyph[],
  positions: RenderPosition[],
  xStart: number,
  yStart: number,
  tmYOverride?: number,
): void => {
  const commands: string[] = [];
  const scale = ctx._fontSize / 1000;
  let x = xStart;
  let y = yStart;
  let last = 0;
  let hadOffset = false;

  // Poppler's /ActualText word placement combines the raw Tm y with the
  // pre-BDC translation and ignores an inner `cm`. Put the text matrix at the
  // reflected (PDF bottom-origin) baseline so plain pdftotext sorts lines top
  // to bottom, then compensate visually with `cm`; glyph positions are
  // unchanged. Read the outer CTM before applying our own transforms.
  const outerY = ctx.page.height - (ctx._ctm?.[5] ?? ctx.page.height);
  const tmY = tmYOverride ?? ctx.page.height - 2 * outerY;

  ctx.save();
  ctx.transform(1, 0, 0, -1, 0, ctx.page.height);
  y = ctx.page.height - y;
  const cmY = y - tmY;
  if (cmY !== 0) ctx.addContent(`1 0 0 1 0 ${number(cmY)} cm`);

  if (ctx.page.fonts[ctx._font.id] == null) {
    ctx.page.fonts[ctx._font.id] = ctx._font.ref();
  }

  ctx.addContent("BT");
  ctx.addContent(`1 0 0 1 ${number(x)} ${number(tmY)} Tm`);
  ctx.addContent(`/${ctx._font.id} ${number(ctx._fontSize)} Tf`);

  const encoded = encodeGlyphs(ctx._font, glyphs);
  const addSegment = (cur: number) => {
    if (last < cur) {
      const hex = encoded.slice(last, cur).join("");
      const advance = positions[cur - 1].xAdvance - positions[cur - 1].advanceWidth;
      commands.push(`<${hex}> ${number(-advance)}`);
    }
    last = cur;
  };
  const flush = (end: number) => {
    addSegment(end);
    if (commands.length > 0) {
      ctx.addContent(`[${commands.join(" ")}] TJ`);
      commands.length = 0;
    }
  };

  for (let i = 0; i < positions.length; i += 1) {
    const pos = positions[i];
    if (pos.xOffset || pos.yOffset) {
      flush(i);
      ctx.addContent(`1 0 0 1 ${number(x + pos.xOffset * scale)} ${number(tmY + pos.yOffset * scale)} Tm`);
      flush(i + 1);
      hadOffset = true;
    } else {
      if (hadOffset) {
        ctx.addContent(`1 0 0 1 ${number(x)} ${number(tmY)} Tm`);
        hadOffset = false;
      }
      if (pos.xAdvance - pos.advanceWidth !== 0) addSegment(i + 1);
    }
    x += pos.xAdvance * scale;
  }

  flush(positions.length);
  ctx.addContent("ET");
  ctx.restore();
};

const winAnsiDecoder = new TextDecoder("windows-1252");

const codePointsText = (glyph: FontkitGlyph, standardFont: boolean): string => {
  const cps = glyph.codePoints;
  if (!cps?.length) return "";
  // Standard PDF fonts store WinAnsi character codes, where 0x80-0x9F differ
  // from Unicode (e.g. em dash is 0x97, not U+0097).
  if (standardFont) {
    return winAnsiDecoder.decode(Uint8Array.from(cps.map((cp) => cp & 0xff)));
  }
  return String.fromCodePoint(...cps);
};

/** Logical text of one rendered run (tagged Bengali tokens + plain Latin). */
function runLogicalText(glyphs: FontkitGlyph[], standardFont: boolean): string {
  let text = "";
  let i = 0;
  while (i < glyphs.length) {
    const tag = glyphs[i][GLYPH_TEXT_TAG];
    if (!tag) {
      text += codePointsText(glyphs[i], standardFont);
      i += 1;
      continue;
    }
    let end = i + 1;
    while (end < glyphs.length && glyphs[end][GLYPH_TEXT_TAG]?.id === tag.id) end += 1;
    if (end - i === tag.count) {
      text += tag.text;
    } else {
      for (let j = i; j < end; j += 1) text += codePointsText(glyphs[j], standardFont);
    }
    i = end;
  }
  return text;
}

type CollectedRun = { x: number; y: number; width: number; text: string };
type PlanStep = { lineText: string; desiredY: number; isFirst: boolean; isLast: boolean };

type RenderState =
  | { mode: "collect"; runs: CollectedRun[]; pageHeight: number }
  | { mode: "replay"; plan: PlanStep[]; index: number };

const storage = new AsyncLocalStorage<RenderState>();

const deviceOrigin = (ctx: RenderCtx, x: number, y: number): { x: number; y: number } => {
  const [m0, m1, m2, m3, m4, m5] = ctx._ctm || [1, 0, 0, 1, 0, 0];
  return { x: m0 * x + m2 * y + m4, y: m1 * x + m3 * y + m5 };
};

function buildPlan(runs: CollectedRun[], pageHeight: number): PlanStep[] {
  const groups: {
    y: number;
    lastX: number;
    lastEnd: number;
    runIndices: number[];
    text: string;
  }[] = [];
  for (let i = 0; i < runs.length; i += 1) {
    const run = runs[i];
    const current = groups[groups.length - 1];
    // A line continues while the baseline y matches and x moves right;
    // two-column rows or a new block restart at the left and start a new line.
    if (!current || Math.abs(run.y - current.y) > 1 || run.x < current.lastX - 1) {
      groups.push({
        y: run.y,
        lastX: run.x,
        lastEnd: run.x + run.width,
        runIndices: [i],
        text: run.text,
      });
    } else {
      const gap = run.x - current.lastEnd;
      if (gap > 0.4 && !/\s$/.test(current.text) && !/^\s/.test(run.text)) {
        current.text += " ";
      }
      current.text += run.text;
      current.runIndices.push(i);
      current.lastX = run.x;
      current.lastEnd = Math.max(current.lastEnd, run.x + run.width);
    }
  }

  const plan: PlanStep[] = new Array(runs.length);
  const topY = pageHeight - 2;
  const bottomY = 2;
  const stepY = groups.length > 1 ? (topY - bottomY) / (groups.length - 1) : 0;
  groups.forEach((group, groupIndex) => {
    const lineText = group.text.replace(/[ \t]+/g, " ").trim().normalize("NFC");
    // Give each line a distinct descending ActualText y in content order so
    // plain pdftotext's block sort preserves the document reading order even
    // for side-by-side columns and equal baselines.
    const desiredY = topY - groupIndex * stepY;
    group.runIndices.forEach((runIndex, position) => {
      plan[runIndex] = {
        lineText,
        desiredY,
        isFirst: position === 0,
        isLast: position === group.runIndices.length - 1,
      };
    });
  });
  return plan;
}

/**
 * Render once to collect line texts, then replay the same deterministic render
 * with line-level ActualText spans. Used only for documents that embed Bengali
 * fonts (Latin-only PDFs bypass this path entirely).
 */
export async function renderWithLogicalText<T>(render: () => Promise<T>): Promise<T> {
  const collect = {
    mode: "collect" as const,
    runs: [] as CollectedRun[],
    pageHeight: 841.89,
  };
  await storage.run(collect, render);
  const replay: RenderState = {
    mode: "replay",
    plan: buildPlan(collect.runs, collect.pageHeight),
    index: 0,
  };
  return storage.run(replay, render);
}

/**
 * Install the glyph hook once. Only required for Bengali PDFs (calls come from
 * routes that registered the embedded fonts); Latin-only PDFs never call it.
 */
export function installLogicalTextExtraction(): void {
  if (hooked) return;
  hooked = true;
  type GlyphsFn = (
    this: RenderCtx,
    glyphs: FontkitGlyph[],
    positions: RenderPosition[],
    x: number,
    y: number,
  ) => void;
  const glyphsImpl: GlyphsFn = function glyphs(this: RenderCtx, glyphList, rawPositions, x, y) {
    if (!glyphList?.length) return;
    // Match @react-pdf/render: convert textkit positions once, before emitting.
    const scale = 1000 / this._fontSize;
    const unitsPerEm = (this._font as unknown as { font?: { unitsPerEm?: number } }).font?.unitsPerEm || 1000;
    const advanceWidthScale = 1000 / unitsPerEm;
    const positions = rawPositions.map((pos, i) => ({
      xAdvance: pos.xAdvance * scale,
      yAdvance: pos.yAdvance * scale,
      xOffset: pos.xOffset,
      yOffset: pos.yOffset,
      advanceWidth: (glyphList[i] as RenderGlyph).advanceWidth * advanceWidthScale,
    }));

    const state = storage.getStore();
    if (state?.mode === "collect") {
      state.pageHeight = this.page.height;
      const origin = deviceOrigin(this, x, y);
      const userAdvance = positions.reduce(
        (sum, pos) => sum + pos.xAdvance * (this._fontSize / 1000),
        0,
      );
      const ctm = this._ctm || [1, 0, 0, 1, 0, 0];
      const width = userAdvance * Math.hypot(ctm[0], ctm[1]);
      state.runs.push({ ...origin, width, text: runLogicalText(glyphList, !this._font.subset) });
      renderDefaultGlyphs(this, glyphList, positions, x, y);
      return;
    }
    if (state?.mode === "replay") {
      const step = state.plan[state.index];
      state.index += 1;
      if (step?.lineText) {
        const ctm = this._ctm || [1, 0, 0, 1, 0, 0];
        const outerY = this.page.height - ctm[5];
        const tmY = step.desiredY - outerY;
        if (step.isFirst) this.markContent("Span", { actual: step.lineText });
        renderDefaultGlyphs(this, glyphList, positions, x, y, tmY);
        if (step.isLast) this.endMarkedContent();
        return;
      }
    }
    renderDefaultGlyphs(this, glyphList, positions, x, y);
  };

  const protos = new Set<object>();
  protos.add(PDFDocument.prototype as unknown as object);
  try {
    const required = createRequire(import.meta.url)("pdfkit") as {
      default?: { prototype?: object };
      PDFDocument?: { prototype?: object };
    };
    const cjsProto = required?.PDFDocument?.prototype ?? required?.default?.prototype;
    if (cjsProto) protos.add(cjsProto);
  } catch {
    // The ESM prototype is already patched.
  }
  for (const proto of protos) {
    (proto as { glyphs: GlyphsFn }).glyphs = glyphsImpl;
  }
}
