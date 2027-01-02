"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Download, ImageUp, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { PHOTO_RESIZER_STRINGS } from "@/lib/i18n";
import { LOCALE_PRESETS, type LocalePresetId } from "@/lib/photo-presets";

type PresetId = "photo" | "signature" | "sigbank" | "passport" | "bcs" | "bank" | "custom" | LocalePresetId;
type Format = "jpg" | "png";

const PRESETS: Record<Exclude<PresetId, "custom">, { w: number; h: number; maxKb: number }> = {
  photo: { w: 300, h: 300, maxKb: 100 },
  signature: { w: 300, h: 80, maxKb: 60 },
  sigbank: { w: 200, h: 80, maxKb: 30 },
  passport: { w: 413, h: 531, maxKb: 0 },
  bcs: { w: 300, h: 300, maxKb: 100 },
  bank: { w: 200, h: 200, maxKb: 50 },
  foto34: { w: 354, h: 472, maxKb: 100 },
  carnet: { w: 413, h: 531, maxKb: 0 },
  identite: { w: 413, h: 531, maxKb: 0 },
  linkedin: { w: 400, h: 400, maxKb: 0 },
};

interface ResultInfo {
  url: string;
  bytes: number;
  width: number;
  height: number;
  quality: number | null;
  overLimit: boolean;
}

function toBlob(canvas: HTMLCanvasElement, type: string, quality?: number): Promise<Blob | null> {
  return new Promise((resolve) => canvas.toBlob((b) => resolve(b), type, quality));
}

function clamp(v: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, v));
}

export default function PhotoResizer() {
  const { lang, localizedHref } = useLanguage();
  const t = PHOTO_RESIZER_STRINGS[lang];
  const [img, setImg] = useState<HTMLImageElement | null>(null);
  const [imgUrl, setImgUrl] = useState("");
  const [preset, setPreset] = useState<PresetId>("photo");
  const [customW, setCustomW] = useState("300");
  const [customH, setCustomH] = useState("300");
  const [customKb, setCustomKb] = useState("100");
  const [format, setFormat] = useState<Format>("jpg");
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [err, setErr] = useState("");
  const [result, setResult] = useState<ResultInfo | null>(null);
  const [busy, setBusy] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const dragRef = useRef<{ x: number; y: number; panX: number; panY: number } | null>(null);

  const dims = (() => {
    if (preset === "custom") {
      const w = clamp(Math.round(Number(customW) || 0), 16, 4000) || 300;
      const h = clamp(Math.round(Number(customH) || 0), 16, 4000) || 300;
      const kbRaw = customKb.trim();
      const kb = kbRaw === "" ? 0 : clamp(Math.round(Number(kbRaw) || 0), 1, 5000);
      return { w, h, maxKb: kb };
    }
    return PRESETS[preset];
  })();

  const sourceRect = useCallback(
    (image: HTMLImageElement, w: number, h: number, z: number, p: { x: number; y: number }) => {
      const aspect = w / h;
      const iw = image.naturalWidth;
      const ih = image.naturalHeight;
      let sw: number;
      let sh: number;
      if (iw / ih > aspect) {
        sh = ih;
        sw = ih * aspect;
      } else {
        sw = iw;
        sh = iw / aspect;
      }
      const zoomedW = clamp(sw / z, 1, iw);
      const zoomedH = clamp(sh / z, 1, ih);
      const slackX = iw - zoomedW;
      const slackY = ih - zoomedH;
      const sx = clamp(slackX / 2 + p.x * (slackX / 2), 0, slackX);
      const sy = clamp(slackY / 2 + p.y * (slackY / 2), 0, slackY);
      return { sx, sy, sw: zoomedW, sh: zoomedH };
    },
    [],
  );

  // Draw + encode whenever inputs change.
  useEffect(() => {
    if (!img) return;
    let cancelled = false;
    const timer = window.setTimeout(async () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      canvas.width = dims.w;
      canvas.height = dims.h;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      if (format === "jpg") {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, dims.w, dims.h);
      } else {
        ctx.clearRect(0, 0, dims.w, dims.h);
      }
      ctx.imageSmoothingQuality = "high";
      const { sx, sy, sw, sh } = sourceRect(img, dims.w, dims.h, zoom, pan);
      try {
        ctx.drawImage(img, sx, sy, sw, sh, 0, 0, dims.w, dims.h);
      } catch {
        return;
      }
      setBusy(true);
      try {
        let blob: Blob | null;
        let quality: number | null = null;
        let overLimit = false;
        if (format === "png") {
          blob = await toBlob(canvas, "image/png");
          if (dims.maxKb > 0 && blob && blob.size > dims.maxKb * 1024) overLimit = true;
        } else if (dims.maxKb <= 0) {
          quality = 0.92;
          blob = await toBlob(canvas, "image/jpeg", quality);
        } else {
          // Binary search JPG quality to fit the KB limit while keeping dimensions exact.
          let lo = 0.3;
          let hi = 0.95;
          let best: { blob: Blob; q: number } | null = null;
          let smallest: { blob: Blob; q: number } | null = null;
          for (let i = 0; i < 8; i += 1) {
            const q = (lo + hi) / 2;
            const b = await toBlob(canvas, "image/jpeg", q);
            if (!b) break;
            if (!smallest || b.size < smallest.blob.size) smallest = { blob: b, q };
            if (b.size <= dims.maxKb * 1024) {
              best = { blob: b, q };
              lo = q;
            } else {
              hi = q;
            }
          }
          if (best) {
            blob = best.blob;
            quality = best.q;
          } else {
            blob = smallest?.blob ?? null;
            quality = smallest?.q ?? null;
            overLimit = true;
          }
        }
        if (!blob || cancelled) return;
        const url = URL.createObjectURL(blob);
        if (cancelled) {
          URL.revokeObjectURL(url);
          return;
        }
        setResult({ url, bytes: blob.size, width: dims.w, height: dims.h, quality, overLimit });
      } finally {
        if (!cancelled) setBusy(false);
      }
    }, 120);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [img, dims.w, dims.h, dims.maxKb, format, zoom, pan, sourceRect]);

  // Revoke previous result URL when replaced/unmounted.
  useEffect(() => {
    if (!result) return;
    return () => URL.revokeObjectURL(result.url);
  }, [result]);

  useEffect(() => {
    if (!imgUrl) return;
    return () => URL.revokeObjectURL(imgUrl);
  }, [imgUrl]);

  function onFile(file: File | undefined) {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setErr(t.errors.type);
      return;
    }
    setErr("");
    const url = URL.createObjectURL(file);
    const el = new Image();
    el.onload = () => {
      setImgUrl(url);
      setImg(el);
      setZoom(1);
      setPan({ x: 0, y: 0 });
    };
    el.onerror = () => {
      URL.revokeObjectURL(url);
      setErr(t.errors.read);
    };
    el.src = url;
  }

  function choosePreset(id: PresetId) {
    setPreset(id);
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }

  function onPointerDown(e: React.PointerEvent<HTMLCanvasElement>) {
    if (!img) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = { x: e.clientX, y: e.clientY, panX: pan.x, panY: pan.y };
  }
  function onPointerMove(e: React.PointerEvent<HTMLCanvasElement>) {
    const d = dragRef.current;
    if (!d || !img) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const aspect = dims.w / dims.h;
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;
    let sw: number;
    let sh: number;
    if (iw / ih > aspect) {
      sh = ih;
      sw = ih * aspect;
    } else {
      sw = iw;
      sh = iw / aspect;
    }
    sw = clamp(sw / zoom, 1, iw);
    sh = clamp(sh / zoom, 1, ih);
    const slackX = iw - sw;
    const slackY = ih - sh;
    // Dragging right moves the image right => crop window moves left.
    const dxFrac = slackX > 0.5 ? -((e.clientX - d.x) / rect.width) * (sw / slackX) : 0;
    const dyFrac = slackY > 0.5 ? -((e.clientY - d.y) / rect.height) * (sh / slackY) : 0;
    setPan({ x: clamp(d.panX + dxFrac, -1, 1), y: clamp(d.panY + dyFrac, -1, 1) });
  }
  function onPointerUp() {
    dragRef.current = null;
  }

  const kb = result ? result.bytes / 1024 : 0;
  const fileExt = format === "png" ? "png" : "jpg";
  const downloadName = `photo-${dims.w}x${dims.h}.${fileExt}`;
  const hasLimit = dims.maxKb > 0;
  const withinLimit = result ? !hasLimit || result.bytes <= dims.maxKb * 1024 : true;
  const limitText = t.underLimit.replace("{kb}", String(dims.maxKb));

  return (
    <div>
      <div className="mb-8 text-center">
        <p className="text-sm font-semibold uppercase tracking-wide text-indigo-600">{t.eyebrow}</p>
        <h1 className="mx-auto mt-2 max-w-2xl text-3xl font-bold leading-tight sm:text-4xl">{t.title}</h1>
        <p className="mx-auto mt-3 max-w-2xl text-slate-600 dark:text-slate-300">{t.intro}</p>
      </div>
      <div className="grid gap-5 lg:grid-cols-2">
        {/* Controls */}
        <div className="min-w-0 space-y-4">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_5px_22px_rgba(25,39,75,.045)] sm:p-5">
            <label htmlFor="photo-resizer-file" className="inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500">
              <ImageUp size={16} /> {img ? t.changePhoto : t.upload}
            </label>
            <input
              id="photo-resizer-file"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="sr-only"
              onChange={(e) => {
                onFile(e.target.files?.[0]);
                e.target.value = "";
              }}
            />
            <p className="mt-2 text-xs leading-relaxed text-slate-500 dark:text-slate-300">{t.uploadHint}</p>
            <p className="mt-1 flex items-start gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
              <ShieldCheck size={14} className="mt-0.5 shrink-0" /> {t.privacy}
            </p>
            {err && <p className="mt-2 text-sm font-medium text-rose-600">{err}</p>}
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_5px_22px_rgba(25,39,75,.045)] sm:p-5">
            <fieldset>
              <legend className="text-xs font-semibold uppercase tracking-wide text-slate-500">{t.presetLabel}</legend>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {([...(["photo", "signature", "sigbank", "passport", "bcs", "bank", "custom"] as const), ...(LOCALE_PRESETS[lang].map((p) => p.id) as LocalePresetId[])] as PresetId[]).map((id) => { const lp = LOCALE_PRESETS[lang].find((p) => p.id === id); return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={preset === id}
                    onClick={() => choosePreset(id)}
                    className={`min-h-12 rounded-xl border px-3 py-2 text-left transition ${preset === id ? "border-indigo-600 bg-indigo-50 text-indigo-700" : "border-slate-200 text-slate-600 hover:border-slate-300"}`}
                  >
                    <span className="block text-sm font-semibold">{lp ? lp.label : t.presets[id as keyof typeof t.presets].label}</span>
                    <span className="mt-0.5 block text-[11px] leading-snug opacity-75">{lp ? lp.hint : t.presets[id as keyof typeof t.presets].hint}</span>
                  </button>
                ); })}
              </div>
            </fieldset>

            {preset === "custom" && (
              <div className="mt-3 grid grid-cols-3 gap-2">
                <div>
                  <label className={labelCls} htmlFor="custom-width">{t.width}</label>
                  <input id="custom-width" type="number" min={16} max={4000} className={inputCls} value={customW} onChange={(e) => setCustomW(e.target.value)} />
                </div>
                <div>
                  <label className={labelCls} htmlFor="custom-height">{t.height}</label>
                  <input id="custom-height" type="number" min={16} max={4000} className={inputCls} value={customH} onChange={(e) => setCustomH(e.target.value)} />
                </div>
                <div>
                  <label className={labelCls} htmlFor="custom-kb">{t.maxKb}</label>
                  <input id="custom-kb" type="number" min={1} max={5000} className={inputCls} value={customKb} onChange={(e) => setCustomKb(e.target.value)} placeholder="100" />
                </div>
                <p className="col-span-3 text-xs text-slate-500 dark:text-slate-300">{t.maxKbHint}</p>
              </div>
            )}

            <div className="mt-4">
              <label className={labelCls} htmlFor="photo-zoom">{t.zoom}: {zoom.toFixed(1)}×</label>
              <input
                id="photo-zoom"
                type="range"
                min={1}
                max={3}
                step={0.05}
                value={zoom}
                onChange={(e) => setZoom(Number(e.target.value))}
                className="w-full accent-indigo-600"
                disabled={!img}
              />
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2">
              <div>
                <span className={labelCls}>{t.format}</span>
                <div className="flex gap-2">
                  {(["jpg", "png"] as const).map((f) => (
                    <button
                      key={f}
                      type="button"
                      aria-pressed={format === f}
                      onClick={() => setFormat(f)}
                      className={`min-h-12 flex-1 rounded-lg border px-3 text-sm font-semibold transition ${format === f ? "border-indigo-600 bg-indigo-50 text-indigo-700" : "border-slate-200 text-slate-600 hover:border-slate-300"}`}
                    >
                      {f === "jpg" ? t.jpg : t.png}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex items-end">
                <a
                  id="photo-resizer-download"
                  href={result && !busy ? result.url : undefined}
                  download={downloadName}
                  aria-disabled={!result || busy}
                  className={`inline-flex min-h-12 w-full items-center justify-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold transition ${result && !busy ? "bg-[#3157d5] text-white hover:bg-[#2446b7]" : "pointer-events-none bg-slate-200 text-slate-500 dark:bg-slate-700 dark:text-slate-400"}`}
                >
                  <Download size={15} /> {busy ? t.processing : t.download}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Preview + result */}
        <div className="min-w-0 space-y-4">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_5px_22px_rgba(25,39,75,.045)] sm:p-5">
            <div className={`flex items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 dark:border-slate-600 dark:bg-slate-800/60 ${img ? "" : "min-h-[180px]"}`}>
              {img ? (
                <canvas
                  id="resizer-preview"
                  data-testid="resizer-preview"
                  ref={canvasRef}
                  onPointerDown={onPointerDown}
                  onPointerMove={onPointerMove}
                  onPointerUp={onPointerUp}
                  onPointerCancel={onPointerUp}
                  className={`${dims.w>dims.h?"w-full":"w-auto"} max-h-[340px] max-w-full cursor-grab touch-none rounded-md border border-slate-200 bg-white object-contain shadow-sm active:cursor-grabbing`}
                  style={{ aspectRatio: `${dims.w} / ${dims.h}` }}
                />
              ) : (
                <p className="py-10 text-center text-sm text-slate-500 dark:text-slate-300">{t.emptyPreview}</p>
              )}
            </div>
            {img && <p className="mt-3 text-xs text-slate-500 dark:text-slate-300">{t.cropHint}</p>}
            {result && (
              <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm sm:grid-cols-4">
                <div><dt className="text-xs text-slate-500">{t.dimensions}</dt><dd className="font-semibold text-slate-900">{result.width}×{result.height} px</dd></div>
                <div><dt className="text-xs text-slate-500">{t.fileSize}</dt><dd className="font-semibold text-slate-900" data-testid="result-kb">{kb.toFixed(1)} KB</dd></div>
                <div><dt className="text-xs text-slate-500">{t.quality}</dt><dd className="font-semibold text-slate-900">{result.quality ? result.quality.toFixed(2) : "—"}</dd></div>
                <div><dt className="text-xs text-slate-500">{t.resultTitle}</dt><dd className={`font-semibold ${withinLimit ? "text-emerald-700" : "text-rose-600"}`}>{hasLimit ? limitText : t.noLimit}</dd></div>
                {!withinLimit && (
                  <p className="col-span-2 rounded-lg bg-amber-50 px-3 py-2 text-xs font-medium text-amber-800 sm:col-span-4">
                    {format === "png" ? t.overLimitPng.replace("{kb}", String(dims.maxKb)) : t.overLimit.replace("{kb}", String(dims.maxKb))}
                  </p>
                )}
              </dl>
            )}
          </div>
        </div>
      </div>

      <section className="mt-14">
        <h2 className="text-center text-2xl font-bold">{t.howTitle}</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {t.howSteps.map(([title, body]) => (
            <div key={title} className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_5px_22px_rgba(25,39,75,.045)]">
              <h3 className="font-bold text-slate-900">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-12 max-w-3xl">
        <h2 className="text-center text-2xl font-bold">{t.faqTitle}</h2>
        <div className="mt-4 space-y-3">
          {t.faqs.map(([q, a]) => (
            <details key={q} className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700">
              <summary className="cursor-pointer font-semibold text-slate-900 dark:text-slate-100">{q}</summary>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <div className="mt-12 rounded-[24px] bg-indigo-600 px-6 py-9 text-center text-white">
        <h2 className="text-2xl font-bold">{t.ctaTitle}</h2>
        <p className="mx-auto mt-2 max-w-md text-indigo-100">{t.ctaBody}</p>
        <Link href={localizedHref("/builder")} className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-indigo-700 hover:bg-indigo-50">
          {t.ctaButton} <ArrowRight size={17} />
        </Link>
      </div>

    </div>
  );
}

const inputCls =
  "w-full rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-base text-slate-900 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 sm:text-sm";
const labelCls = "mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500";
