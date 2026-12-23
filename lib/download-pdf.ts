import type { CVData } from "@/lib/cv";

/** Professional download filename, e.g. "Ana-Silva-CV.pdf". */
export function pdfFilename(data: CVData): string {
  const base = (data.fullName || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60)
    .replace(/-+$/g, "");
  return `${base || "QuickCV"}-CV.pdf`;
}

function contentDispositionFilename(header: string | null): string | null {
  if (!header) return null;
  const star = header.match(/filename\*=UTF-8''([^;]+)/i);
  if (star) {
    try {
      return decodeURIComponent(star[1].trim().replace(/^"|"$/g, ""));
    } catch {
      /* fall through */
    }
  }
  const plain = header.match(/filename="([^"]+)"/i) ?? header.match(/filename=([^;]+)/i);
  return plain ? plain[1].trim().replace(/^"|"$/g, "") : null;
}

/**
 * Generate a real PDF file on the server (exact A4, vector text, no
 * print-dialog settings involved) and trigger a browser download.
 * Throws on failure so callers can fall back to window.print().
 */
export async function downloadCVPdf(data: CVData): Promise<void> {
  const res = await fetch("/api/pdf", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(`PDF generation failed (${res.status})`);

  const blob = await res.blob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = contentDispositionFilename(res.headers.get("Content-Disposition")) || pdfFilename(data);
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}

/** Fallback only: print with a meaningful document title so the saved file is named well. */
export function printCV(data: CVData): void {
  const previous = document.title;
  const name = data.fullName.trim() || "CV";
  document.title = `${name} — CV`;
  const restore = () => {
    document.title = previous;
    window.removeEventListener("afterprint", restore);
  };
  window.addEventListener("afterprint", restore, { once: true });
  window.print();
  window.setTimeout(restore, 1500);
}
