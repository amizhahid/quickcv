"use client";

import { useEffect, useRef, useState } from "react";
import { FileText, Upload, X } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { CV_IMPORT_STRINGS } from "@/lib/i18n";
import type { CvImportErrorCode, ImportFieldKey, ImportedCvData, ParsedImport } from "@/lib/cv-import";

const MAX_BYTES = 15 * 1024 * 1024;

export default function CvImportDialog({
  onClose,
  onApply,
}: {
  onClose: () => void;
  onApply: (imported: ImportedCvData, fields: ImportFieldKey[]) => void;
}) {
  const { lang } = useLanguage();
  const t = CV_IMPORT_STRINGS[lang];
  const [parsed, setParsed] = useState<ParsedImport | null>(null);
  const [selected, setSelected] = useState<Set<ImportFieldKey>>(new Set());
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [confirming, setConfirming] = useState(false);
  const [fileName, setFileName] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    closeRef.current?.focus();
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  function errorMessage(code: string): string {
    const map: Record<CvImportErrorCode, string> = {
      bad_pdf: t.errBadPdf,
      pdf_scanned: t.errPdfScanned,
      bad_docx: t.errBadDocx,
      bad_json: t.errBadJson,
      bad_backup: t.errBadBackup,
      empty: t.errEmpty,
      no_fields: t.errNoFields,
      unsupported: t.errUnsupported,
      too_large: t.errTooLarge,
      generic: t.errGeneric,
    };
    return map[code as CvImportErrorCode] ?? t.errGeneric;
  }

  async function parseFile(file: File): Promise<ParsedImport> {
    if (file.size > MAX_BYTES) {
      const err = new Error("too_large") as Error & { code: string };
      err.code = "too_large";
      throw err;
    }
    const name = file.name.toLowerCase();
    const type = file.type.toLowerCase();
    if (name.endsWith(".pdf") || type === "application/pdf") {
      const [{ extractPdfText }, { extractFieldsFromText, importedFieldKeys }] = await Promise.all([
        import("@/lib/cv-import/pdf"),
        import("@/lib/cv-import"),
      ]);
      const text = await extractPdfText(await file.arrayBuffer());
      const imported = extractFieldsFromText(text);
      return { format: "pdf", imported, fields: importedFieldKeys(imported) };
    }
    if (name.endsWith(".docx") || type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document") {
      const [{ extractDocxText }, { extractFieldsFromText, importedFieldKeys }] = await Promise.all([
        import("@/lib/cv-import/docx"),
        import("@/lib/cv-import"),
      ]);
      const text = await extractDocxText(await file.arrayBuffer());
      const imported = extractFieldsFromText(text);
      return { format: "docx", imported, fields: importedFieldKeys(imported) };
    }
    if (name.endsWith(".json") || type === "application/json") {
      const { parseCvBackup } = await import("@/lib/cv-import");
      return parseCvBackup(await file.text());
    }
    if (name.endsWith(".txt") || type === "text/plain") {
      const { extractFieldsFromText, importedFieldKeys } = await import("@/lib/cv-import");
      const imported = extractFieldsFromText(await file.text());
      return { format: "txt", imported, fields: importedFieldKeys(imported) };
    }
    const err = new Error("unsupported") as Error & { code: string };
    err.code = "unsupported";
    throw err;
  }

  async function handleFile(file: File | undefined) {
    if (!file) return;
    setBusy(true);
    setError("");
    setConfirming(false);
    setParsed(null);
    setFileName(file.name);
    try {
      const result = await parseFile(file);
      setParsed(result);
      setSelected(new Set(result.fields));
    } catch (err) {
      const code = typeof (err as { code?: unknown })?.code === "string" ? (err as { code: string }).code : "generic";
      setError(errorMessage(code));
    } finally {
      setBusy(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  function fieldLabel(key: ImportFieldKey): string {
    const map: Record<ImportFieldKey, string> = {
      fullName: t.fieldFullName,
      title: t.fieldTitle,
      email: t.fieldEmail,
      phone: t.fieldPhone,
      location: t.fieldLocation,
      website: t.fieldWebsite,
      summary: t.fieldSummary,
      declaration: t.fieldDeclaration,
      experience: t.fieldExperience,
      education: t.fieldEducation,
      skills: t.fieldSkills,
      languages: t.fieldLanguages,
      projects: t.fieldProjects,
      references: t.fieldReferences,
      bd: t.fieldBd,
      design: t.fieldDesign,
    };
    return map[key];
  }

  function fieldValue(key: ImportFieldKey, imported: ImportedCvData): string {
    switch (key) {
      case "fullName":
      case "title":
      case "email":
      case "phone":
      case "location":
      case "website":
      case "summary":
      case "declaration":
        return imported[key] ?? "";
      case "experience":
        return (imported.experience ?? [])
          .map((e) => {
            const dates = [e.start, e.end].filter(Boolean).join(" – ");
            return [e.role, e.company, dates ? `(${dates})` : ""].filter(Boolean).join(" — ");
          })
          .join("\n");
      case "education":
        return (imported.education ?? [])
          .map((e) => [e.school || e.board, e.degree || e.exam, e.field || e.group, e.result || e.description].filter(Boolean).join(" · "))
          .join("\n");
      case "skills":
        return (imported.skills ?? []).join(", ");
      case "languages":
        return (imported.languages ?? []).join(", ");
      case "projects":
        return (imported.projects ?? []).map((p) => p.name).join(", ");
      case "references":
        return (imported.references ?? []).map((r) => [r.name, r.designation].filter(Boolean).join(" — ")).join("; ");
      case "bd":
        return Object.values(imported.bd ?? {}).filter((v): v is string => Boolean(v && v.trim())).join(" · ");
      case "design":
        return [imported.template, imported.accent, imported.language, imported.photo ? "photo" : ""].filter(Boolean).join(" · ");
    }
  }

  function toggle(key: ImportFieldKey) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  }

  const allSelected = parsed ? parsed.fields.every((key) => selected.has(key)) : false;

  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center bg-slate-950/60 p-3 sm:p-4"
      onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="cv-import-title"
        className="flex max-h-[92dvh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-white text-slate-900 shadow-2xl dark:bg-slate-900 dark:text-slate-100"
      >
        <div className="flex items-start justify-between gap-3 border-b border-slate-200 p-4 dark:border-slate-700">
          <div className="min-w-0">
            <h2 id="cv-import-title" className="text-lg font-bold">{t.modalTitle}</h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">{t.privacyNote}</p>
          </div>
          <button ref={closeRef} type="button" onClick={onClose} aria-label={t.close} className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800">
            <X size={18} />
          </button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto p-4">
          {!confirming && (
            <>
              <div className="rounded-xl border border-dashed border-slate-300 p-4 text-center dark:border-slate-600">
                <p className="text-sm text-slate-600 dark:text-slate-300">{t.fileHint}</p>
                <input
                  ref={inputRef}
                  id="cv-import-file"
                  type="file"
                  accept=".pdf,.docx,.json,.txt,application/pdf,application/json,text/plain,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                  className="sr-only"
                  onChange={(e) => void handleFile(e.target.files?.[0])}
                />
                <button
                  type="button"
                  onClick={() => inputRef.current?.click()}
                  disabled={busy}
                  className="mt-3 inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-[#3157d5] px-4 py-2 text-sm font-semibold text-white hover:bg-[#2446b7] disabled:opacity-60"
                >
                  {busy ? <FileText size={16} /> : <Upload size={16} />}
                  {busy ? t.parsing : t.chooseFile}
                </button>
                {fileName && <p className="mt-2 break-all text-xs text-slate-500">{fileName}</p>}
              </div>

              {error && (
                <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm leading-relaxed text-rose-800 dark:border-rose-500/40 dark:bg-rose-950/30 dark:text-rose-200">
                  {error}
                </div>
              )}

              {parsed && (
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-bold">{t.applySelected}</p>
                    <button
                      type="button"
                      onClick={() => setSelected(allSelected ? new Set() : new Set(parsed.fields))}
                      className="min-h-[36px] rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                    >
                      {t.selectAll}
                    </button>
                  </div>
                  <ul className="mt-3 space-y-2">
                    {parsed.fields.map((key) => {
                      const value = fieldValue(key, parsed.imported);
                      return (
                        <li key={key} className="rounded-xl border border-slate-200 p-3 dark:border-slate-700">
                          <label className="flex items-start gap-3">
                            <input
                              type="checkbox"
                              checked={selected.has(key)}
                              onChange={() => toggle(key)}
                              className="mt-1 h-4 w-4 shrink-0 accent-indigo-600"
                            />
                            <span className="min-w-0 flex-1">
                              <span className="block text-sm font-semibold">{fieldLabel(key)}</span>
                              <span className="mt-0.5 block whitespace-pre-line break-words text-xs leading-relaxed text-slate-600 dark:text-slate-300">{value}</span>
                            </span>
                          </label>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </>
          )}

          {confirming && parsed && (
            <div>
              <h3 className="text-base font-bold">{t.confirmTitle}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{t.confirmBody}</p>
              <p className="mt-3 text-sm font-semibold">{selected.size} · {t.applySelected}</p>
            </div>
          )}
        </div>

        {parsed && (
          <div className="flex flex-wrap items-center justify-end gap-2 border-t border-slate-200 p-4 dark:border-slate-700">
            {confirming ? (
              <>
                <button type="button" onClick={() => setConfirming(false)} className="min-h-[40px] rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 dark:border-slate-600 dark:text-slate-200">
                  {t.back}
                </button>
                <button
                  type="button"
                  onClick={() => onApply(parsed.imported, parsed.fields.filter((f) => selected.has(f)))}
                  className="min-h-[40px] rounded-lg bg-[#3157d5] px-4 py-2 text-sm font-semibold text-white hover:bg-[#2446b7]"
                >
                  {t.confirmApply}
                </button>
              </>
            ) : (
              <>
                <button type="button" onClick={onClose} className="min-h-[40px] rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 dark:border-slate-600 dark:text-slate-200">
                  {t.cancel}
                </button>
                <button
                  type="button"
                  disabled={selected.size === 0}
                  onClick={() => setConfirming(true)}
                  title={selected.size === 0 ? t.nothingSelected : undefined}
                  className="min-h-[40px] rounded-lg bg-[#3157d5] px-4 py-2 text-sm font-semibold text-white hover:bg-[#2446b7] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {t.applySelected}
                </button>
              </>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
