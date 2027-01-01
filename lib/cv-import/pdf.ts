import { unzlibSync } from "fflate";
import { CvImportError } from "../cv-import.ts";

type Mat = [number, number, number, number, number, number];
type PdfVal =
  | { t: "num"; v: number }
  | { t: "str"; v: string }
  | { t: "name"; v: string }
  | { t: "arr"; v: PdfVal[] }
  | { t: "dict"; v: Record<string, PdfVal> }
  | { t: "op"; v: string };

type Piece = { text: string; x: number; y: number };

const IDENTITY: Mat = [1, 0, 0, 1, 0, 0];
const WS = new Set([0, 9, 10, 12, 13, 32]);
const DELIM = new Set([40, 41, 60, 62, 91, 93, 123, 125, 47, 37]);

function mul(m: Mat, n: Mat): Mat {
  const [a, b, c, d, e, f] = m;
  const [A, B, C, D, E, F] = n;
  return [
    a * A + b * C,
    a * B + b * D,
    c * A + d * C,
    c * B + d * D,
    e * A + f * C + E,
    e * B + f * D + F,
  ];
}

function bytesToBinary(bytes: Uint8Array): string {
  let out = "";
  const chunk = 8192;
  for (let i = 0; i < bytes.length; i += chunk) {
    out += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return out;
}

const cp1252 = new TextDecoder("windows-1252");

function decodePdfBytes(bytes: number[] | string): string {
  const codes = typeof bytes === "string" ? Array.from(bytes, (ch) => ch.charCodeAt(0) & 0xff) : bytes;
  if (codes.length >= 2 && codes[0] === 0xfe && codes[1] === 0xff) {
    let out = "";
    for (let i = 2; i + 1 < codes.length; i += 2) {
      out += String.fromCharCode((codes[i] << 8) | codes[i + 1]);
    }
    return out;
  }
  if (codes.length >= 2 && codes[0] === 0xff && codes[1] === 0xfe) {
    let out = "";
    for (let i = 2; i + 1 < codes.length; i += 2) {
      out += String.fromCharCode(codes[i] | (codes[i + 1] << 8));
    }
    return out;
  }
  try {
    return cp1252.decode(new Uint8Array(codes));
  } catch {
    return String.fromCharCode(...codes);
  }
}

class Scanner {
  s: string;
  i = 0;
  constructor(s: string) {
    this.s = s;
  }
  skipSpace() {
    const s = this.s;
    while (this.i < s.length) {
      const c = s.charCodeAt(this.i);
      if (WS.has(c)) {
        this.i += 1;
      } else if (c === 37) {
        while (this.i < s.length && s.charCodeAt(this.i) !== 10 && s.charCodeAt(this.i) !== 13) this.i += 1;
      } else break;
    }
  }
  readLiteral(): string {
    const s = this.s;
    this.i += 1; // (
    let depth = 1;
    const out: number[] = [];
    while (this.i < s.length) {
      const ch = s[this.i++];
      const code = ch.charCodeAt(0) & 0xff;
      if (ch === "\\") {
        if (this.i >= s.length) break;
        const esc = s[this.i++];
        const map: Record<string, number> = { n: 10, r: 13, t: 9, b: 8, f: 12, "(": 40, ")": 41, "\\": 92 };
        if (esc in map) out.push(map[esc]);
        else if (esc === "\r" || esc === "\n") {
          if (esc === "\r" && s[this.i] === "\n") this.i += 1;
        } else if (/[0-7]/.test(esc)) {
          let oct = esc;
          for (let k = 0; k < 2 && /[0-7]/.test(s[this.i] ?? ""); k += 1) oct += s[this.i++];
          out.push(parseInt(oct, 8) & 0xff);
        } else out.push(esc.charCodeAt(0) & 0xff);
      } else if (ch === "(") {
        depth += 1;
        out.push(code);
      } else if (ch === ")") {
        depth -= 1;
        if (depth === 0) break;
        out.push(code);
      } else {
        out.push(code);
      }
    }
    return decodePdfBytes(out);
  }
  readHex(): string {
    const s = this.s;
    this.i += 1; // <
    let hex = "";
    while (this.i < s.length && s[this.i] !== ">") {
      const ch = s[this.i++];
      if (/[0-9a-fA-F]/.test(ch)) hex += ch;
    }
    if (this.i < s.length) this.i += 1; // >
    if (hex.length % 2) hex += "0";
    const out: number[] = [];
    for (let k = 0; k < hex.length; k += 2) out.push(parseInt(hex.slice(k, k + 2), 16));
    return decodePdfBytes(out);
  }
  readName(): string {
    const s = this.s;
    this.i += 1; // /
    let name = "";
    while (this.i < s.length) {
      const c = s.charCodeAt(this.i);
      if (WS.has(c) || DELIM.has(c)) break;
      name += s[this.i++];
    }
    return name;
  }
  readDict(): Record<string, PdfVal> {
    const s = this.s;
    this.i += 2; // <<
    const dict: Record<string, PdfVal> = {};
    while (this.i < s.length) {
      this.skipSpace();
      if (s[this.i] === ">" && s[this.i + 1] === ">") {
        this.i += 2;
        break;
      }
      if (s[this.i] !== "/") {
        this.i += 1;
        continue;
      }
      const key = this.readName();
      const value = this.readValue();
      if (value) dict[key] = value;
    }
    return dict;
  }
  readArray(): PdfVal[] {
    const s = this.s;
    this.i += 1; // [
    const arr: PdfVal[] = [];
    while (this.i < s.length) {
      this.skipSpace();
      if (s[this.i] === "]") {
        this.i += 1;
        break;
      }
      const value = this.readValue();
      if (!value) break;
      arr.push(value);
    }
    return arr;
  }
  readValue(): PdfVal | null {
    this.skipSpace();
    const s = this.s;
    if (this.i >= s.length) return null;
    const ch = s[this.i];
    if (ch === "(") return { t: "str", v: this.readLiteral() };
    if (ch === "<") {
      if (s[this.i + 1] === "<") return { t: "dict", v: this.readDict() };
      return { t: "str", v: this.readHex() };
    }
    if (ch === "[") return { t: "arr", v: this.readArray() };
    if (ch === "/") return { t: "name", v: this.readName() };
    if (ch === "]" || ch === ">" || ch === ")" || ch === "{" || ch === "}") {
      this.i += 1;
      return { t: "op", v: ch };
    }
    let token = "";
    while (this.i < s.length) {
      const c = s.charCodeAt(this.i);
      if (WS.has(c) || DELIM.has(c)) break;
      token += s[this.i++];
    }
    if (!token) {
      this.i += 1;
      return null;
    }
    if (/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(token)) return { t: "num", v: Number(token) };
    return { t: "op", v: token };
  }
}

function extractPiecesFromContent(content: string): Piece[] {
  const scanner = new Scanner(content);
  const pieces: Piece[] = [];
  let ctm: Mat = [...IDENTITY];
  let tm: Mat = [...IDENTITY];
  const stack: Mat[] = [];
  let operands: PdfVal[] = [];
  const marked: ({ text: string; pos: { x: number; y: number } | null } | null)[] = [];

  const effPos = () => {
    const m = mul(ctm, tm);
    return { x: m[4], y: m[5] };
  };
  const committedActual = () => {
    for (let k = marked.length - 1; k >= 0; k -= 1) {
      if (marked[k]) return marked[k];
    }
    return null;
  };

  while (scanner.i < content.length) {
    const value = scanner.readValue();
    if (!value) continue;
    if (value.t !== "op") {
      operands.push(value);
      continue;
    }
    const op = value.v;
    if (op === "q") stack.push([...ctm]);
    else if (op === "Q") ctm = stack.pop() ?? [...IDENTITY];
    else if (op === "cm") {
      const nums = operands.slice(-6).map((o) => (o.t === "num" ? o.v : 0));
      if (nums.length === 6) ctm = mul(ctm, nums as Mat);
    } else if (op === "BT") tm = [...IDENTITY];
    else if (op === "Tm") {
      const nums = operands.slice(-6).map((o) => (o.t === "num" ? o.v : 0));
      if (nums.length === 6) tm = nums as Mat;
    } else if (op === "Td" || op === "TD") {
      const nums = operands.slice(-2).map((o) => (o.t === "num" ? o.v : 0));
      if (nums.length === 2) tm = [tm[0], tm[1], tm[2], tm[3], tm[4] + nums[0], tm[5] + nums[1]];
    } else if (op === "T*") {
      tm = [tm[0], tm[1], tm[2], tm[3], tm[4], tm[5] - 12];
    } else if (op === "BDC" || op === "BMC") {
      const dict = operands.find((o) => o.t === "dict");
      const actual = dict && dict.t === "dict" ? dict.v.ActualText : undefined;
      if (actual && actual.t === "str" && actual.v) {
        const pos = effPos();
        marked.push({ text: actual.v, pos });
      } else {
        marked.push(null);
      }
    } else if (op === "EMC") {
      const entry = marked.pop();
      if (entry) pieces.push({ text: entry.text, x: entry.pos?.x ?? 0, y: entry.pos?.y ?? 0 });
    } else if (op === "Tj" || op === "TJ" || op === "'" || op === "\"") {
      const active = committedActual();
      if (active) {
        if (!active.pos) active.pos = effPos();
      } else {
        const operand = operands[operands.length - 1];
        let text = "";
        if (operand?.t === "str") text = operand.v;
        else if (operand?.t === "arr") {
          text = operand.v.map((item) => (item.t === "str" ? item.v : "")).join("");
        }
        if (text) {
          const pos = effPos();
          pieces.push({ text, x: pos.x, y: pos.y });
        }
      }
    }
    operands = [];
  }
  for (let k = marked.length - 1; k >= 0; k -= 1) {
    const entry = marked[k];
    if (entry) pieces.push({ text: entry.text, x: entry.pos?.x ?? 0, y: entry.pos?.y ?? 0 });
  }
  return pieces;
}

function piecesToLines(pieces: Piece[], hasActualText: boolean): string[] {
  const lines: string[] = [];
  if (hasActualText) {
    for (const piece of pieces) {
      for (const part of piece.text.split(/\r?\n/)) {
        const clean = part.replace(/[\u0000-\u001f]+/g, " ").replace(/\s+/g, " ").trim();
        if (clean) lines.push(clean);
      }
    }
    return lines;
  }
  let current = "";
  let lineY: number | null = null;
  let prevX = 0;
  let prevLen = 0;
  for (const piece of pieces) {
    const text = piece.text.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]+/g, " ").replace(/[ \f\v]+/g, " ").trim();
    if (!text) continue;
    if (lineY === null || Math.abs(piece.y - lineY) > 2.5) {
      if (current) lines.push(current);
      current = text;
      lineY = piece.y;
    } else {
      const gap = piece.x - (prevX + prevLen * 4.5);
      const sep = gap > 12 ? " | " : current && !/\s$/.test(current) && !/^\s/.test(text) ? " " : "";
      current += `${sep}${text}`;
    }
    prevX = piece.x;
    prevLen = text.length;
  }
  if (current) lines.push(current);
  return lines.map((line) => line.replace(/[ \t]+/g, " ").trim());
}

function decodeStreams(bytes: Uint8Array): { streams: string[]; hasActualText: boolean } {
  const bin = bytesToBinary(bytes);
  const chunks: string[] = [];
  let cursor = 0;
  while (cursor < bin.length) {
    const streamIdx = bin.indexOf("stream", cursor);
    if (streamIdx < 0) break;
    // "stream" must be followed by CR/LF/EOL.
    let start = streamIdx + 6;
    if (bin[start] === "\r" && bin[start + 1] === "\n") start += 2;
    else if (bin[start] === "\n") start += 1;
    else if (bin[start] === "\r") start += 1;
    else {
      cursor = streamIdx + 6;
      continue;
    }
    const endIdx = bin.indexOf("endstream", start);
    if (endIdx < 0) break;
    let dataStr = bin.slice(start, endIdx);
    dataStr = dataStr.replace(/\r?\n$/, "");
    const dictStart = Math.max(0, streamIdx - 400);
    const dict = bin.slice(dictStart, streamIdx);
    let text = "";
    const raw = Uint8Array.from(dataStr, (ch) => ch.charCodeAt(0) & 0xff);
    if (dict.includes("/FlateDecode")) {
      try {
        text = bytesToBinary(unzlibSync(raw));
      } catch {
        text = "";
      }
    } else {
      text = dataStr;
    }
    if (text.includes("BT") || text.includes("ActualText")) chunks.push(text);
    cursor = endIdx + 9;
  }
  const hasActualText = chunks.some((c) => c.includes("/ActualText"));
  return { streams: chunks, hasActualText };
}

export async function extractPdfText(buffer: ArrayBuffer): Promise<string> {
  const bytes = new Uint8Array(buffer);
  const head = bytesToBinary(bytes.subarray(0, Math.min(bytes.length, 1024)));
  if (!head.includes("%PDF-")) throw new CvImportError("bad_pdf");
  const { streams, hasActualText } = decodeStreams(bytes);
  if (!streams.length) throw new CvImportError("pdf_scanned");
  const allPieces: Piece[] = [];
  for (const stream of streams) {
    allPieces.push(...extractPiecesFromContent(stream));
  }
  const lines = piecesToLines(allPieces, hasActualText);
  const text = lines.join("\n").trim();
  if (!text || text.replace(/\s/g, "").length < 4) throw new CvImportError("pdf_scanned");
  return text;
}
