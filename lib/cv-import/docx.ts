import { strFromU8, unzipSync } from "fflate";
import { CvImportError } from "../cv-import.ts";

function decodeEntities(text: string): string {
  return text
    .replace(/&#x([0-9a-f]+);/gi, (_, hex: string) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, num: string) => String.fromCodePoint(Number(num)))
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, "&");
}

export async function extractDocxText(buffer: ArrayBuffer): Promise<string> {
  let files: Record<string, Uint8Array>;
  try {
    files = unzipSync(new Uint8Array(buffer));
  } catch {
    throw new CvImportError("bad_docx");
  }
  const doc = files["word/document.xml"];
  if (!doc) throw new CvImportError("bad_docx");
  const xml = strFromU8(doc);
  const cellText = (cellXml: string) =>
    decodeEntities(
      (cellXml.match(/<w:t(?:\s[^>]*)?>([\s\S]*?)<\/w:t>/g) ?? [])
        .map((chunk) => chunk.replace(/<[^>]+>/g, ""))
        .join(" "),
    ).replace(/[ \u00a0]+/g, " ").trim();
  const tableToText = (tableXml: string) =>
    (tableXml.match(/<w:tr(?:\s[^>]*)?>[\s\S]*?<\/w:tr>/g) ?? [])
      .map((row) => {
        const cells = (row.match(/<w:tc(?:\s[^>]*)?>[\s\S]*?<\/w:tc>/g) ?? []).map(cellText);
        return cells.join("\t");
      })
      .filter((row) => row.replace(/\t/g, "").trim())
      .join("\n");
  const plainToText = (chunk: string) =>
    decodeEntities(
      chunk
        .replace(/<w:tab[^>]*\/>/g, "\t")
        .replace(/<w:br[^>]*\/>/g, "\n")
        .replace(/<w:cr[^>]*\/>/g, "\n")
        .replace(/<\/w:p>/g, "\n")
        .replace(/<[^>]+>/g, ""),
    );
  const parts = xml.split(/(<w:tbl(?:\s[^>]*)?>[\s\S]*?<\/w:tbl>)/g);
  const text = parts
    .map((part, index) => (index % 2 === 1 ? tableToText(part) : plainToText(part)))
    .join("\n");
  const lines = text
    .replace(/\r\n?/g, "\n")
    .split("\n")
    .map((line) =>
      line
        .split("\t")
        .map((cell) => cell.replace(/[ \u00a0]+/g, " ").trim())
        .join("\t")
        .replace(/\t+$/g, "")
        .trim(),
    )
    .filter((line) => line.length > 0);
  const result = lines.join("\n").trim();
  if (!result) throw new CvImportError("bad_docx");
  return result;
}
