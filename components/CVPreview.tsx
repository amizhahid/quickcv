import type { CVData, CvLanguage } from "@/lib/cv";
import { cvLabels } from "@/lib/i18n";
import { containsBengali } from "@/lib/bengali";

function dateRange(start: string, end: string, current?: boolean, present = "Present"): string {
  if (!start && !end && !current) return "";
  if (current) return `${start || "…"} — ${present}`;
  if (start && end) return `${start} — ${end}`;
  return start || end || "";
}

function Bullets({ text, light, accent }: { text: string; light?: boolean; accent?: string }) {
  const lines = text.split("\n").map((l) => l.trim().replace(/^[-•]\s*/, "")).filter(Boolean);
  if (lines.length === 0) return null;
  if (lines.length === 1 && !light) return <p className="mt-1 text-[12px] leading-relaxed text-slate-600">{lines[0]}</p>;
  return (
    <ul className={`mt-1.5 flex flex-col gap-1 text-[12px] leading-relaxed ${light ? "text-white/85" : "text-slate-600"}`}>
      {lines.map((line, i) => (
        <li key={i} className="flex gap-2">
          <span aria-hidden className={light ? "text-white/70" : ""} style={light || !accent ? undefined : { color: accent }}>
            •
          </span>
          <span className="min-w-0">{line}</span>
        </li>
      ))}
    </ul>
  );
}

function SectionTitle({ children, accent, light, center, bold }: { children: string; accent: string; light?: boolean; center?: boolean; bold?: boolean }) {
  const tracked = containsBengali(children) ? "" : "uppercase tracking-[0.16em]";
  if (bold) {
    return (
      <h3 className={`text-[12px] font-extrabold ${tracked}`} style={{ color: accent }}>
        {children}
        <span aria-hidden className="mt-1 block h-[3px] w-8" style={{ backgroundColor: accent }} />
      </h3>
    );
  }
  if (center) {
    return (
      <h3 className={`text-center text-[11px] font-bold ${tracked}`} style={{ color: accent }}>
        {children}
        <span aria-hidden className="mx-auto mt-1 block h-0.5 w-8" style={{ backgroundColor: accent }} />
      </h3>
    );
  }
  return (
    <h3 className={`flex items-center gap-2.5 text-[11px] font-bold ${tracked} ${light ? "text-white" : ""}`} style={light ? undefined : { color: accent }}>
      <span className="shrink-0">{children}</span>
      <span aria-hidden className={`h-0 flex-1 border-t ${light ? "border-white/40" : "border-slate-200"}`} />
    </h3>
  );
}

function EntryHead({ title, date, light }: { title: string; date: string; light?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <p className={`min-w-0 text-[13px] font-bold leading-snug ${light ? "text-white" : "text-slate-900"}`}>{title}</p>
      {date && <p className={`shrink-0 whitespace-nowrap text-[11px] tabular-nums ${light ? "text-white/70" : "text-slate-500"}`}>{date}</p>}
    </div>
  );
}

/** Uploaded photo rendered as a CSS background (data URL) — crisp in print/PDF. */
function Photo({ src, className }: { src: string; className: string }) {
  if (!src) return null;
  return (
    <div
      role="img"
      aria-label="CV photo"
      className={`${className} shrink-0 bg-cover bg-center [print-color-adjust:exact]`}
      style={{ backgroundImage: `url("${src}")` }}
    />
  );
}

export default function CVPreview({ data, printArea = false, language }: { data: CVData; printArea?: boolean; language?: CvLanguage }) {
  const printId = printArea ? "cv-print" : undefined;
  const accent = data.accent;
  const photo = data.photo || "";
  const labels = cvLabels(language ?? data.language);
  const contact = [data.email, data.phone, data.location, data.website].filter(Boolean).join("  ·  ");
  const hasExp = data.experience.some((e) => e.role || e.company);
  const hasEdu = data.education.some((e) => e.school);
  const name = data.fullName || "Your Name";
  const trackCls = (text: string, tracking: string) => (containsBengali(text) ? "" : `uppercase ${tracking}`);
  const bold = data.template === "bold";
  const fontFamily = data.fontFamily === "serif"
    ? '"Noto Serif Bengali", Georgia, "Times New Roman", serif'
    : '"Noto Sans Bengali", ui-sans-serif, system-ui, -apple-system, sans-serif';
  const fontScale = data.fontSize === "s" ? 0.94 : data.fontSize === "l" ? 1.06 : 1;
  const fontStyle = { fontFamily, fontSize: `${fontScale * 100}%` } as const;
  const order = (data.sectionOrder && data.sectionOrder.length ? data.sectionOrder : ["summary", "experience", "education", "projects", "skills", "languages", "references", "bd"]) as string[];
  const hidden = new Set<string>((data.hiddenSections || []) as string[]);
  const isDefaultOrder = order.filter((id) => !id.startsWith("custom:")).join(",") === "summary,experience,education,projects,skills,languages,references,bd";
  const customById = new Map((data.customSections || []).map((s) => [s.id, s]));
  const customBlock = (id: string) => {
    const section = customById.get(id);
    if (!section) return null;
    const entries = (section.entries || []).filter((e) => e.title || e.subtitle || e.date || e.description);
    if (!entries.length && !section.title.trim()) return null;
    return (
      <section key={`custom-${id}`}>
        <SectionTitle accent={accent} bold={bold}>{section.title.trim() || "Section"}</SectionTitle>
        <div className="mt-3 space-y-4">
          {entries.map((e) => (
            <div key={e.id}>
              <EntryHead title={e.title || "—"} date={e.date} />
              {e.subtitle && <p className="text-[12px] font-semibold" style={{ color: accent }}>{e.subtitle}</p>}
              <Bullets text={e.description || ""} accent={accent} />
            </div>
          ))}
        </div>
      </section>
    );
  };

  const experienceBlock = (light?: boolean) =>
    hasExp && (
      <section>
        <SectionTitle accent={accent} light={light} bold={bold}>{labels.experience}</SectionTitle>
        <div className="mt-3 space-y-4">
          {data.experience.filter((e) => e.role || e.company).map((e) => (
            <div key={e.id}>
              <EntryHead title={e.role || "Role"} date={dateRange(e.start, e.end, e.current, labels.present)} light={light} />
              {e.company && <p className="text-[12px] font-semibold" style={{ color: light ? "#fff" : accent }}>{e.company}</p>}
              <Bullets text={e.description} light={light} accent={accent} />
            </div>
          ))}
        </div>
      </section>
    );

  const educationBlock = (light?: boolean) =>
    hasEdu && (
      <section>
        <SectionTitle accent={accent} light={light} bold={bold}>{labels.education}</SectionTitle>
        <div className="mt-3 space-y-3">
          {data.education.filter((e) => e.school).map((e) => (
            <div key={e.id}>
              <EntryHead title={e.school} date={dateRange(e.start, e.end, false, labels.present)} light={light} />
              {[e.degree, e.field, e.result].some(Boolean) && (
                <p className={`text-[12px] ${light ? "text-white/85" : "text-slate-600"}`}>
                  {[e.degree, e.field, e.result].filter(Boolean).join(", ")}
                </p>
              )}
              <Bullets text={e.description} light={light} accent={accent} />
            </div>
          ))}
        </div>
      </section>
    );

  const projectsBlock = (light?: boolean) =>
    data.projects.some((p) => p.name) && (
      <section>
        <SectionTitle accent={accent} light={light} bold={bold}>{labels.projects}</SectionTitle>
        <div className="mt-3 space-y-3">
          {data.projects.filter((p) => p.name).map((p) => (
            <div key={p.id}>
              <div className="flex items-baseline justify-between gap-3">
                <p className={`min-w-0 text-[13px] font-bold leading-snug ${light ? "text-white" : "text-slate-900"}`}>{p.name}</p>
                {p.link && <p className="min-w-0 break-all text-right text-[11px]" style={{ color: light ? "#fff" : accent }}>{p.link}</p>}
              </div>
              <Bullets text={p.description} light={light} accent={accent} />
            </div>
          ))}
        </div>
      </section>
    );

  const referencesBlock = (light?: boolean) => {
    const refs = (data.references || []).filter((r) => r.name || r.designation || r.organization || r.phone || r.email);
    if (!refs.length) return null;
    return (
      <section>
        <SectionTitle accent={accent} light={light} bold={bold}>{labels.references}</SectionTitle>
        <div className="mt-2.5 grid grid-cols-2 gap-4">
          {refs.map((r) => (
            <div key={r.id} className={`text-[11px] leading-relaxed ${light ? "text-white/85" : "text-slate-700"}`}>
              {r.name && <p className={`font-bold ${light ? "text-white" : "text-slate-900"}`}>{r.name}</p>}
              {r.designation && <p>{r.designation}</p>}
              {r.organization && <p className="break-words">{r.organization}</p>}
              {r.phone && <p className="break-words">{r.phone}</p>}
              {r.email && <p className="break-all">{r.email}</p>}
            </div>
          ))}
        </div>
      </section>
    );
  };

  const skillsBlock = (light?: boolean) =>
    data.skills.length > 0 && (
      <section>
        <SectionTitle accent={accent} light={light}>{labels.skills}</SectionTitle>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {data.skills.map((s, i) => (
            <span
              key={i}
              className={`rounded border px-2 py-0.5 text-[11px] font-medium leading-relaxed ${light ? "border-white/40 text-white" : "border-slate-200 bg-slate-50 text-slate-700"}`}
            >
              {s}
            </span>
          ))}
        </div>
      </section>
    );

  const languagesBlock = (light?: boolean) =>
    data.languages.length > 0 && (
      <section>
        <SectionTitle accent={accent} light={light}>{labels.languages}</SectionTitle>
        <ul className={`mt-2 space-y-1 text-[12px] ${light ? "text-white/85" : "text-slate-600"}`}>
          {data.languages.map((l, i) => (
            <li key={i}>• {l}</li>
          ))}
        </ul>
      </section>
    );

  const profileBlock = (center = false) =>
    data.summary && (
      <section>
        <SectionTitle accent={accent} center={center} bold={bold}>{labels.profile}</SectionTitle>
        <p className={`${center ? "mx-auto max-w-2xl text-center" : ""} mt-2 text-[12.5px] leading-relaxed text-slate-600`}>{data.summary}</p>
      </section>
    );

  /* ---------- MODERN (sidebar) ---------- */
  if (data.template === "modern") {
    return (
      <div
        id={printId}
        className="grid min-h-[297mm] w-full grid-cols-[32%_1fr] bg-white qc-cv-paper text-left shadow-xl [print-color-adjust:exact]"
        style={{ width: "210mm", ...fontStyle }}
      >
        <aside className="p-7 text-white" style={{ backgroundColor: accent }}>
          <Photo src={photo} className="mb-4 h-24 w-24 rounded-full border-2 border-white/50" />
          <p className="text-[22px] font-bold leading-tight">{name}</p>
          {data.title && <p className={`mt-1 text-[12px] font-medium text-white/80 ${trackCls(data.title, "tracking-wider")}`}>{data.title}</p>}
          {contact && (
            <div className="mt-6">
              <SectionTitle accent="#fff" light>{labels.contact}</SectionTitle>
              <ul className="mt-2 space-y-1.5 break-words text-[11.5px] leading-relaxed text-white/85">
                {[data.email, data.phone, data.location, data.website].filter(Boolean).map((c, i) => (
                  <li key={i}>{c}</li>
                ))}
              </ul>
            </div>
          )}
          <div className="mt-6 space-y-6">
            {skillsBlock(true)}
            {languagesBlock(true)}
          </div>
        </aside>
        <div className="space-y-6 p-7">
          {profileBlock()}
          {experienceBlock()}
          {educationBlock()}
          {projectsBlock()}
          {referencesBlock()}
        </div>
      </div>
    );
  }

  /* ---------- MINIMAL ---------- */
  if (data.template === "minimal") {
    return (
      <div id={printId} className="min-h-[297mm] bg-white qc-cv-paper p-10 text-left shadow-xl [print-color-adjust:exact]" style={{ width: "210mm", ...fontStyle }}>
        <div className="flex items-start justify-between gap-6">
          <div>
            <p className={`${containsBengali(name) ? "qc-bengali-serif" : "font-serif"} text-[26px] font-semibold text-slate-900`}>{name}</p>
            {data.title && <p className={`mt-1 text-[12px] ${trackCls(data.title, "tracking-[0.25em]")}`} style={{ color: accent }}>{data.title}</p>}
            {contact && <p className="mt-3 text-[11.5px] text-slate-500">{contact}</p>}
          </div>
          <Photo src={photo} className="h-20 w-20 rounded-full" />
        </div>
        <div className="mt-8 space-y-7">
          {profileBlock()}
          {experienceBlock()}
          {educationBlock()}
          {projectsBlock()}
          {referencesBlock()}
          <div className="grid grid-cols-2 gap-6">
            {skillsBlock()}
            {languagesBlock()}
          </div>
        </div>
      </div>
    );
  }

  /* ---------- EXECUTIVE (serif, fine rules) ---------- */
  if (data.template === "executive") {
    return (
      <div id={printId} className="min-h-[297mm] bg-white qc-cv-paper p-10 text-left shadow-xl [print-color-adjust:exact]" style={{ width: "210mm", ...fontStyle }}>
        <header className="flex items-start justify-between gap-6 border-b-2 pb-5" style={{ borderColor: accent }}>
          <div>
            <p className={`${containsBengali(name) ? "qc-bengali-serif" : "font-serif"} text-[28px] font-bold leading-tight text-slate-900`}>{name}</p>
            {data.title && <p className={`mt-1.5 text-[12px] font-semibold ${trackCls(data.title, "tracking-[0.28em]")}`} style={{ color: accent }}>{data.title}</p>}
            {contact && <p className={`mt-3 text-[11.5px] text-slate-500 ${containsBengali(contact) ? "" : "tracking-wide"}`}>{contact}</p>}
          </div>
          <Photo src={photo} className="h-24 w-24 rounded-full border-2" />
        </header>
        <div className="mt-1 border-b border-slate-200 pb-1" />
        <div className="mt-7 space-y-7">
          {profileBlock()}
          {experienceBlock()}
          {educationBlock()}
          {projectsBlock()}
          {referencesBlock()}
          <div className="grid grid-cols-2 gap-6">
            {skillsBlock()}
            {languagesBlock()}
          </div>
        </div>
      </div>
    );
  }

  /* ---------- CREATIVE (coloured header band) ---------- */
  if (data.template === "creative") {
    return (
      <div id={printId} className="min-h-[297mm] bg-white qc-cv-paper text-left shadow-xl [print-color-adjust:exact]" style={{ width: "210mm", ...fontStyle }}>
        <header className="flex items-center gap-5 p-8 text-white" style={{ backgroundColor: accent }}>
          <Photo src={photo} className="h-24 w-24 rounded-full border-4 border-white/60" />
          <div>
            <p className="text-[26px] font-bold leading-tight">{name}</p>
            {data.title && <p className={`mt-1 text-[12px] font-semibold text-white/85 ${trackCls(data.title, "tracking-[0.22em]")}`}>{data.title}</p>}
            {contact && <p className="mt-2.5 text-[11.5px] leading-relaxed text-white/85">{contact}</p>}
          </div>
        </header>
        <div className="space-y-6 p-8">
          {profileBlock()}
          {experienceBlock()}
          {educationBlock()}
          {projectsBlock()}
          {referencesBlock()}
          <div className="grid grid-cols-2 gap-6">
            {skillsBlock()}
            {languagesBlock()}
          </div>
        </div>
      </div>
    );
  }

  /* ---------- TIMELINE (dates in a left rail with a guide line) ---------- */
  if (data.template === "timeline") {
    const timelineRow = (key: string, date: string, body: React.ReactNode) => (
      <div key={key} className="grid grid-cols-[92px_1fr]">
        <p className="pr-3 pt-3 text-[11px] leading-snug tabular-nums text-slate-500">{date}</p>
        <div className="min-w-0 border-l pb-0.5 pl-4 pt-3" style={{ borderColor: accent }}>{body}</div>
      </div>
    );
    return (
      <div id={printId} className="min-h-[297mm] bg-white qc-cv-paper p-10 text-left shadow-xl [print-color-adjust:exact]" style={{ width: "210mm", ...fontStyle }}>
        <header className="flex items-start justify-between gap-6 border-b border-slate-200 pb-5">
          <div className="min-w-0">
            <p className="text-[28px] font-bold leading-tight text-slate-900">{name}</p>
            {data.title && <p className={`mt-1 text-[12.5px] font-semibold ${trackCls(data.title, "tracking-[0.18em]")}`} style={{ color: accent }}>{data.title}</p>}
            {contact && <p className="mt-2.5 text-[11.5px] text-slate-500">{contact}</p>}
          </div>
          <Photo src={photo} className="h-20 w-20 rounded-lg" />
        </header>
        <div className="mt-6 space-y-6">
          {profileBlock()}
          {hasExp && (
            <section>
              <SectionTitle accent={accent}>{labels.experience}</SectionTitle>
              <div>
                {data.experience.filter((e) => e.role || e.company).map((e) =>
                  timelineRow(
                    e.id,
                    dateRange(e.start, e.end, e.current, labels.present),
                    <>
                      <p className="text-[13px] font-bold leading-snug text-slate-900">{e.role || "Role"}</p>
                      {e.company && <p className="text-[12px] font-semibold" style={{ color: accent }}>{e.company}</p>}
                      <Bullets text={e.description} accent={accent} />
                    </>,
                  ),
                )}
              </div>
            </section>
          )}
          {hasEdu && (
            <section>
              <SectionTitle accent={accent}>{labels.education}</SectionTitle>
              <div>
                {data.education.filter((e) => e.school).map((e) =>
                  timelineRow(
                    e.id,
                    dateRange(e.start, e.end, false, labels.present),
                    <>
                      <p className="text-[13px] font-bold leading-snug text-slate-900">{e.school}</p>
                      {[e.degree, e.field, e.result].some(Boolean) && (
                        <p className="text-[12px] text-slate-600">{[e.degree, e.field, e.result].filter(Boolean).join(", ")}</p>
                      )}
                      <Bullets text={e.description} accent={accent} />
                    </>,
                  ),
                )}
              </div>
            </section>
          )}
          {projectsBlock()}
          {referencesBlock()}
          <div className="grid grid-cols-2 gap-6">
            {data.skills.length > 0 && (
              <section>
                <SectionTitle accent={accent}>{labels.skills}</SectionTitle>
                <p className="mt-2 text-[12px] leading-relaxed text-slate-600">{data.skills.join(" · ")}</p>
              </section>
            )}
            {data.languages.length > 0 && (
              <section>
                <SectionTitle accent={accent}>{labels.languages}</SectionTitle>
                <p className="mt-2 text-[12px] leading-relaxed text-slate-600">{data.languages.join(" · ")}</p>
              </section>
            )}
          </div>
        </div>
      </div>
    );
  }

  /* ---------- BOLD (thick accent bar, large name, plain-text grids) ---------- */
  if (bold) {
    const contactBar = [data.email, data.phone, data.location, data.website].filter(Boolean).join("   |   ");
    const gridList = (title: string, items: string[]) =>
      items.length > 0 && (
        <section>
          <SectionTitle accent={accent} bold>{title}</SectionTitle>
          <ul className="mt-2.5 grid grid-cols-3 gap-x-4 gap-y-1 text-[12px] text-slate-700">
            {items.map((item, i) => (
              <li key={i} className="min-w-0 break-words">{item}</li>
            ))}
          </ul>
        </section>
      );
    return (
      <div id={printId} className="min-h-[297mm] bg-white qc-cv-paper text-left shadow-xl [print-color-adjust:exact]" style={{ width: "210mm", ...fontStyle }}>
        <div aria-hidden className="h-2.5 w-full" style={{ backgroundColor: accent }} />
        <div className="p-10 pt-8">
          <header className="flex items-start justify-between gap-6">
            <div className="min-w-0">
              <p className="text-[32px] font-extrabold leading-none tracking-tight text-slate-900">{name}</p>
              {data.title && <p className={`mt-2.5 text-[12.5px] font-bold ${trackCls(data.title, "tracking-[0.2em]")}`} style={{ color: accent }}>{data.title}</p>}
              {contactBar && <p className="mt-3 text-[11.5px] text-slate-600">{contactBar}</p>}
            </div>
            <Photo src={photo} className="h-20 w-20 rounded-md" />
          </header>
          <div className="mt-8 space-y-6">
            {profileBlock()}
            {experienceBlock()}
            {educationBlock()}
            {projectsBlock()}
            {referencesBlock()}
            {gridList(labels.skills, data.skills)}
            {gridList(labels.languages, data.languages)}
          </div>
        </div>
      </div>
    );
  }

  /* ---------- COMPACT (dense, ATS-safe) ---------- */
  if (data.template === "compact") {
    return (
      <div id={printId} className="min-h-[297mm] bg-white qc-cv-paper p-8 text-left shadow-xl [print-color-adjust:exact]" style={{ width: "210mm", ...fontStyle }}>
        <header className="flex items-start justify-between gap-4 border-b border-slate-300 pb-3">
          <div>
            <p className="text-[22px] font-bold leading-tight text-slate-900">{name}</p>
            {data.title && <p className={`mt-0.5 text-[12px] font-semibold text-slate-700 ${trackCls(data.title, "tracking-wider")}`}>{data.title}</p>}
            {contact && <p className="mt-1.5 text-[11px] text-slate-500">{contact}</p>}
          </div>
          <Photo src={photo} className="h-16 w-16 rounded-lg grayscale" />
        </header>
        <div className="mt-4 space-y-4">
          {profileBlock()}
          {experienceBlock()}
          {educationBlock()}
          {projectsBlock()}
          {referencesBlock()}
          {data.skills.length > 0 && (
            <p className="text-[12px] leading-relaxed text-slate-700">
              <strong className="font-bold text-slate-900">{labels.skills}:</strong> {data.skills.join(" · ")}
            </p>
          )}
          {data.languages.length > 0 && (
            <p className="text-[12px] leading-relaxed text-slate-700">
              <strong className="font-bold text-slate-900">{labels.languages}:</strong> {data.languages.join(" · ")}
            </p>
          )}
        </div>
      </div>
    );
  }

  /* ---------- BD CLASSIC (serif biodata) ---------- */
  if (data.template === "bd-classic") {
    const bd = data.bd || { fatherName:"",motherName:"",dateOfBirth:"",nationality:"",religion:"",maritalStatus:"",presentAddress:"",permanentAddress:"",nid:"",bloodGroup:"" };
    const personalRows: [string, string][] = ([
      [labels.fatherName, bd.fatherName],
      [labels.motherName, bd.motherName],
      [labels.dateOfBirth, bd.dateOfBirth],
      [labels.nationality, bd.nationality],
      [labels.religion, bd.religion],
      [labels.maritalStatus, bd.maritalStatus],
      [labels.presentAddress, bd.presentAddress],
      [labels.permanentAddress, bd.permanentAddress],
      [labels.nid, bd.nid],
      [labels.bloodGroup, bd.bloodGroup],
    ] as [string, string][]).filter(([,v]) => Boolean(v && v.trim()));
    const eduRows = data.education.filter((e) => e.exam || e.school || e.degree || e.board || e.group || e.year || e.result || e.end);
    const objective = (data.summary || data.careerObjective || "").trim();
    const isBn = (language ?? data.language) === "bn";
    const decl = (data.declaration || (isBn ? "আমি এতদ্বারা ঘোষণা করছি যে, উপরে প্রদত্ত সকল তথ্য আমার জ্ঞান ও বিশ্বাসমতে সত্য ও সঠিক।" : "I hereby declare that all the information stated above is true and correct to the best of my knowledge and belief.")).trim();
    const th = "border border-slate-300 bg-slate-50 px-2 py-1.5 text-[10.5px] font-bold text-slate-800";
    const td = "border border-slate-300 px-2 py-1.5 text-[10.5px] text-slate-700 align-top";
    const serifCls = isBn ? "qc-bengali-serif" : "font-serif";
    return (
      <div id={printId} className={`min-h-[297mm] bg-white qc-cv-paper p-9 text-left shadow-xl [print-color-adjust:exact] ${serifCls}`} style={{ width: "210mm", ...fontStyle }}>
        <header className="relative border-b-[3px] pb-4 text-center" style={{ borderColor: accent }}>
          <p className="text-[26px] font-bold leading-tight text-slate-900">{name}</p>
          {data.title && <p className={`mt-1 text-[12px] font-semibold ${trackCls(data.title, "tracking-widest")}`} style={{ color: accent }}>{data.title}</p>}
          {contact && <p className="mt-2 text-[11px] text-slate-600">{contact}</p>}
          <div className="absolute right-0 top-0">
            <Photo src={photo} className="h-24 w-20 border border-slate-300" />
          </div>
        </header>
        <div className="mt-5 space-y-5">
          {objective && (
            <section>
              <SectionTitle accent={accent}>{labels.careerObjective}</SectionTitle>
              <p className="mt-2 text-[12.5px] leading-relaxed text-slate-700">{objective}</p>
            </section>
          )}
          {personalRows.length > 0 && (
            <section>
              <SectionTitle accent={accent}>{labels.personalDetails}</SectionTitle>
              <table className="mt-2 w-full border-collapse">
                <tbody>
                  {personalRows.map(([k,v]) => (
                    <tr key={k}>
                      <td className={`${td} w-[34%] font-semibold text-slate-800`}>{k}</td>
                      <td className={td}>{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          )}
          {eduRows.length > 0 && (
            <section>
              <SectionTitle accent={accent}>{labels.education}</SectionTitle>
              <table className="mt-2 w-full border-collapse">
                <thead>
                  <tr>
                    <th className={th}>{labels.exam}</th>
                    <th className={th}>{labels.board}</th>
                    <th className={th}>{labels.group}</th>
                    <th className={th}>{labels.year}</th>
                    <th className={th}>{labels.result}</th>
                  </tr>
                </thead>
                <tbody>
                  {eduRows.map((e) => (
                    <tr key={e.id}>
                      <td className={td}>{e.exam || e.degree || ""}</td>
                      <td className={td}>{e.board || e.school || ""}</td>
                      <td className={td}>{e.group || e.field || ""}</td>
                      <td className={td}>{e.year || e.end || e.start || ""}</td>
                      <td className={td}>{e.result || ""}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          )}
          {experienceBlock()}
          {projectsBlock()}
          {data.skills.length > 0 && (
            <section>
              <SectionTitle accent={accent}>{labels.skills}</SectionTitle>
              <p className="mt-2 text-[12px] leading-relaxed text-slate-700">{data.skills.join(" • ")}</p>
            </section>
          )}
          {data.languages.length > 0 && (
            <section>
              <SectionTitle accent={accent}>{labels.languages}</SectionTitle>
              <p className="mt-2 text-[12px] leading-relaxed text-slate-700">{data.languages.join(" • ")}</p>
            </section>
          )}
          {referencesBlock()}
          <section>
            <SectionTitle accent={accent}>{labels.declaration}</SectionTitle>
            <p className="mt-2 text-[12.5px] leading-relaxed text-slate-700">{decl}</p>
            <div className="mt-10 flex items-end justify-between gap-6">
              <div>
                <p className="text-[10.5px] text-slate-500">{labels.signature}</p>
                <div className="mt-8 h-px w-40 bg-slate-400" />
                <p className="mt-1 text-[11px] font-semibold text-slate-800">{name}</p>
              </div>
              <p className="text-[10.5px] text-slate-600">{isBn ? "তারিখ: ____/____/________" : "Date: ____/____/________"}</p>
            </div>
          </section>
        </div>
      </div>
    );
  }

  /* ---------- BD MODERN (accent band + sidebar) ---------- */
  if (data.template === "bd-modern") {
    const bd = data.bd || { fatherName:"",motherName:"",dateOfBirth:"",nationality:"",religion:"",maritalStatus:"",presentAddress:"",permanentAddress:"",nid:"",bloodGroup:"" };
    const personalRows: [string, string][] = ([
      [labels.fatherName, bd.fatherName],
      [labels.motherName, bd.motherName],
      [labels.dateOfBirth, bd.dateOfBirth],
      [labels.nationality, bd.nationality],
      [labels.religion, bd.religion],
      [labels.maritalStatus, bd.maritalStatus],
      [labels.presentAddress, bd.presentAddress],
      [labels.permanentAddress, bd.permanentAddress],
      [labels.nid, bd.nid],
      [labels.bloodGroup, bd.bloodGroup],
    ] as [string, string][]).filter(([,v]) => Boolean(v && v.trim()));
    const eduRows = data.education.filter((e) => e.exam || e.school || e.degree || e.board || e.group || e.year || e.result || e.end);
    const objective = (data.summary || data.careerObjective || "").trim();
    const isBn = (language ?? data.language) === "bn";
    const decl = (data.declaration || (isBn ? "আমি এতদ্বারা ঘোষণা করছি যে, উপরে প্রদত্ত সকল তথ্য আমার জ্ঞান ও বিশ্বাসমতে সত্য ও সঠিক।" : "I hereby declare that all the information stated above is true and correct to the best of my knowledge and belief.")).trim();
    const th = "border border-slate-300 bg-slate-50 px-2 py-1.5 text-[10.5px] font-bold text-slate-800";
    const td = "border border-slate-300 px-2 py-1.5 text-[10.5px] text-slate-700 align-top";
    return (
      <div id={printId} className="min-h-[297mm] bg-white qc-cv-paper text-left shadow-xl [print-color-adjust:exact]" style={{ width: "210mm", ...fontStyle }}>
        <header className="flex items-center gap-5 p-7 text-white" style={{ backgroundColor: accent }}>
          <Photo src={photo} className="h-24 w-24 rounded-full border-4 border-white/60" />
          <div className="min-w-0">
            <p className="text-[25px] font-bold leading-tight">{name}</p>
            {data.title && <p className={`mt-1 text-[12px] font-semibold text-white/85 ${trackCls(data.title, "tracking-wider")}`}>{data.title}</p>}
            {contact && <p className="mt-2 text-[11px] leading-relaxed text-white/85">{contact}</p>}
          </div>
        </header>
        <div className="grid grid-cols-[1fr_215px] gap-6 p-7">
          <div className="min-w-0 space-y-5">
            {objective && (
              <section>
                <SectionTitle accent={accent}>{labels.careerObjective}</SectionTitle>
                <p className="mt-2 text-[12px] leading-relaxed text-slate-700">{objective}</p>
              </section>
            )}
            {eduRows.length > 0 && (
              <section>
                <SectionTitle accent={accent}>{labels.education}</SectionTitle>
                <table className="mt-2 w-full border-collapse">
                  <thead>
                    <tr>
                      <th className={th}>{labels.exam}</th>
                      <th className={th}>{labels.board}</th>
                      <th className={th}>{labels.group}</th>
                      <th className={th}>{labels.year}</th>
                      <th className={th}>{labels.result}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {eduRows.map((e) => (
                      <tr key={e.id}>
                        <td className={td}>{e.exam || e.degree || ""}</td>
                        <td className={td}>{e.board || e.school || ""}</td>
                        <td className={td}>{e.group || e.field || ""}</td>
                        <td className={td}>{e.year || e.end || e.start || ""}</td>
                        <td className={td}>{e.result || ""}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </section>
            )}
            {experienceBlock()}
            {projectsBlock()}
          </div>
          <aside className="min-w-0 space-y-5">
            {personalRows.length > 0 && (
              <section>
                <SectionTitle accent={accent}>{labels.personalDetails}</SectionTitle>
                <dl className="mt-2 space-y-2">
                  {personalRows.map(([k,v]) => (
                    <div key={k} className="border-b border-slate-200 pb-1.5">
                      <dt className="text-[9.5px] font-bold uppercase tracking-wide text-slate-500">{k}</dt>
                      <dd className="mt-0.5 text-[11px] leading-snug text-slate-700">{v}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}
            {skillsBlock()}
            {languagesBlock()}
            {(data.references || []).some((r) => r.name || r.designation || r.organization || r.phone || r.email) && (
              <section>
                <SectionTitle accent={accent}>{labels.references}</SectionTitle>
                <div className="mt-2 space-y-3">
                  {(data.references || []).filter((r) => r.name || r.designation || r.organization || r.phone || r.email).map((r) => (
                    <div key={r.id} className="text-[11px] leading-relaxed text-slate-700">
                      {r.name && <p className="font-bold text-slate-900">{r.name}</p>}
                      {r.designation && <p>{r.designation}</p>}
                      {r.organization && <p className="break-words">{r.organization}</p>}
                      {r.phone && <p className="break-words">{r.phone}</p>}
                      {r.email && <p className="break-all">{r.email}</p>}
                    </div>
                  ))}
                </div>
              </section>
            )}
          </aside>
        </div>
        <section className="px-7 pb-7">
          <SectionTitle accent={accent}>{labels.declaration}</SectionTitle>
          <p className="mt-2 text-[12px] leading-relaxed text-slate-700">{decl}</p>
          <div className="mt-10 flex items-end justify-between gap-6">
            <div>
              <p className="text-[10.5px] text-slate-500">{labels.signature}</p>
              <div className="mt-8 h-px w-40 bg-slate-400" />
              <p className="mt-1 text-[11px] font-semibold text-slate-800">{name}</p>
            </div>
            <p className="text-[10.5px] text-slate-600">{isBn ? "তারিখ: ____/____/________" : "Date: ____/____/________"}</p>
          </div>
        </section>
      </div>
    );
  }

  /* ---------- ASIA BIODATA (table-heavy) ---------- */
  if (data.template === "asia-biodata") {
    const bd = data.bd || { fatherName:"",motherName:"",dateOfBirth:"",nationality:"",religion:"",maritalStatus:"",presentAddress:"",permanentAddress:"",nid:"",bloodGroup:"" };
    const isBn = (language ?? data.language) === "bn";
    const personalRows: [string, string][] = ([
      [labels.name, name],
      [labels.fatherName, bd.fatherName],
      [labels.motherName, bd.motherName],
      [labels.dateOfBirth, bd.dateOfBirth],
      [labels.nationality, bd.nationality],
      [labels.religion, bd.religion],
      [labels.maritalStatus, bd.maritalStatus],
      [labels.presentAddress, bd.presentAddress],
      [labels.permanentAddress, bd.permanentAddress],
      [labels.nid, bd.nid],
      [labels.bloodGroup, bd.bloodGroup],
      [isBn ? "ইমেইল" : "Email", data.email],
      [isBn ? "ফোন" : "Phone", data.phone],
      [isBn ? "ঠিকানা" : "Location", data.location],
      [isBn ? "ওয়েবসাইট" : "Website", data.website],
    ] as [string, string][]).filter(([,v]) => Boolean(v && v.trim()));
    const eduRows = data.education.filter((e) => e.exam || e.school || e.degree || e.board || e.group || e.year || e.result || e.end);
    const objective = (data.summary || data.careerObjective || "").trim();
    const decl = (data.declaration || (isBn ? "আমি এতদ্বারা ঘোষণা করছি যে, উপরে প্রদত্ত সকল তথ্য আমার জ্ঞান ও বিশ্বাসমতে সত্য ও সঠিক।" : "I hereby declare that all the information stated above is true and correct to the best of my knowledge and belief.")).trim();
    const th = "border border-slate-300 bg-slate-50 px-2 py-1.5 text-[10.5px] font-bold text-slate-800";
    const td = "border border-slate-300 px-2 py-1.5 text-[10.5px] text-slate-700 align-top";
    const expItems = data.experience.filter((e) => e.role || e.company);
    return (
      <div id={printId} className="min-h-[297mm] bg-white qc-cv-paper p-8 text-left shadow-xl [print-color-adjust:exact]" style={{ width: "210mm", ...fontStyle }}>
        <header className="flex items-start justify-between gap-4">
          <div className="min-w-0 flex-1 border-2 px-4 py-3 text-center" style={{ borderColor: accent }}>
            <p className="text-[24px] font-bold leading-tight text-slate-900">{name}</p>
            {data.title && <p className={`mt-1 text-[12px] font-semibold ${trackCls(data.title, "tracking-wider")}`} style={{ color: accent }}>{data.title}</p>}
          </div>
          <Photo src={photo} className="h-24 w-24 shrink-0 rounded-none border border-slate-300" />
        </header>
        <div className="mt-5 space-y-5">
          {objective && (
            <section>
              <SectionTitle accent={accent}>{labels.careerObjective}</SectionTitle>
              <p className="mt-2 text-[12px] leading-relaxed text-slate-700">{objective}</p>
            </section>
          )}
          {personalRows.length > 0 && (
            <section>
              <SectionTitle accent={accent}>{labels.personalDetails}</SectionTitle>
              <table className="mt-2 w-full border-collapse">
                <tbody>
                  {personalRows.map(([k,v]) => (
                    <tr key={k}>
                      <td className={`${td} w-[34%] font-semibold text-slate-800`}>{k}</td>
                      <td className={td}>{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          )}
          {eduRows.length > 0 && (
            <section>
              <SectionTitle accent={accent}>{labels.education}</SectionTitle>
              <table className="mt-2 w-full border-collapse">
                <thead>
                  <tr>
                    <th className={th}>{labels.exam}</th>
                    <th className={th}>{labels.board}</th>
                    <th className={th}>{labels.group}</th>
                    <th className={th}>{labels.year}</th>
                    <th className={th}>{labels.result}</th>
                  </tr>
                </thead>
                <tbody>
                  {eduRows.map((e) => (
                    <tr key={e.id}>
                      <td className={td}>{e.exam || e.degree || ""}</td>
                      <td className={td}>{e.board || e.school || ""}</td>
                      <td className={td}>{e.group || e.field || ""}</td>
                      <td className={td}>{e.year || e.end || e.start || ""}</td>
                      <td className={td}>{e.result || ""}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          )}
          {expItems.length > 0 && (
            <section>
              <SectionTitle accent={accent}>{labels.experience}</SectionTitle>
              <table className="mt-2 w-full border-collapse">
                <thead>
                  <tr>
                    <th className={th}>{isBn ? "পদ" : "Role"}</th>
                    <th className={th}>{labels.organization}</th>
                    <th className={th}>{isBn ? "মেয়াদ" : "Period"}</th>
                    <th className={th}>{isBn ? "বিবরণ" : "Details"}</th>
                  </tr>
                </thead>
                <tbody>
                  {expItems.map((e) => (
                    <tr key={e.id}>
                      <td className={td}>{e.role || ""}</td>
                      <td className={td}>{e.company || ""}</td>
                      <td className={td}>{dateRange(e.start, e.end, e.current, labels.present)}</td>
                      <td className={td}>{e.description.split("\n").map((l) => l.trim()).filter(Boolean).join(" • ")}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          )}
          {projectsBlock()}
          {data.skills.length > 0 && (
            <section>
              <SectionTitle accent={accent}>{labels.skills}</SectionTitle>
              <p className="mt-2 text-[12px] leading-relaxed text-slate-700">{data.skills.join(" • ")}</p>
            </section>
          )}
          {data.languages.length > 0 && (
            <section>
              <SectionTitle accent={accent}>{labels.languages}</SectionTitle>
              <p className="mt-2 text-[12px] leading-relaxed text-slate-700">{data.languages.join(" • ")}</p>
            </section>
          )}
          {referencesBlock()}
          <section>
            <SectionTitle accent={accent}>{labels.declaration}</SectionTitle>
            <p className="mt-2 text-[12px] leading-relaxed text-slate-700">{decl}</p>
            <div className="mt-10 flex items-end justify-between gap-6">
              <div>
                <p className="text-[10.5px] text-slate-500">{labels.signature}</p>
                <div className="mt-8 h-px w-40 bg-slate-400" />
                <p className="mt-1 text-[11px] font-semibold text-slate-800">{name}</p>
              </div>
              <p className="text-[10.5px] text-slate-600">{isBn ? "তারিখ: ____/____/________" : "Date: ____/____/________"}</p>
            </div>
          </section>
        </div>
      </div>
    );
  }

  /* ---------- BD GOVT / BANK ---------- */
  if (data.template === "bd-govt") {
    const bd = data.bd || { fatherName:"",motherName:"",dateOfBirth:"",nationality:"",religion:"",maritalStatus:"",presentAddress:"",permanentAddress:"",nid:"",bloodGroup:"" };
    const personalRows: [string, string][] = ([
      [labels.fatherName, bd.fatherName],
      [labels.motherName, bd.motherName],
      [labels.dateOfBirth, bd.dateOfBirth],
      [labels.nationality, bd.nationality],
      [labels.religion, bd.religion],
      [labels.maritalStatus, bd.maritalStatus],
      [labels.presentAddress, bd.presentAddress],
      [labels.permanentAddress, bd.permanentAddress],
      [labels.nid, bd.nid],
      [labels.bloodGroup, bd.bloodGroup],
    ] as [string, string][]).filter(([,v]) => Boolean(v && v.trim()));
    const eduRows = data.education.filter((e) => e.exam || e.school || e.degree || e.board || e.group || e.year || e.result || e.end);
    const refs = (data.references || []).filter((r) => r.name || r.designation || r.organization || r.phone || r.email);
    const objective = (data.summary || data.careerObjective || "").trim();
    const decl = (data.declaration || (language === "bn" ? "আমি এতদ্বারা ঘোষণা করছি যে, উপরে প্রদত্ত সকল তথ্য আমার জ্ঞান ও বিশ্বাসমতে সত্য ও সঠিক।" : "I hereby declare that all the information stated above is true and correct to the best of my knowledge and belief.")).trim();
    const th = "border border-slate-300 bg-slate-50 px-2 py-1.5 text-[10.5px] font-bold text-slate-800";
    const td = "border border-slate-300 px-2 py-1.5 text-[10.5px] text-slate-700 align-top";
    // Hidden always applies; order applies when changed from default,
    // otherwise keep the official BD sequence.
    const bdSectionNodes: Record<string, React.ReactNode> = {
      summary: (objective && (
            <section>
              <SectionTitle accent={accent}>{labels.careerObjective}</SectionTitle>
              <p className="mt-2 text-[12px] leading-relaxed text-slate-700">{objective}</p>
            </section>
          )),
      bd: (personalRows.length > 0 && (
            <section>
              <SectionTitle accent={accent}>{labels.personalDetails}</SectionTitle>
              <table className="mt-2 w-full border-collapse">
                <tbody>
                  {personalRows.map(([k,v]) => (
                    <tr key={k}>
                      <td className={`${td} w-[34%] font-semibold text-slate-800`}>{k}</td>
                      <td className={td}>{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          )),
      education: (eduRows.length > 0 && (
            <section>
              <SectionTitle accent={accent}>{labels.education}</SectionTitle>
              <table className="mt-2 w-full border-collapse">
                <thead>
                  <tr>
                    <th className={th}>{labels.exam}</th>
                    <th className={th}>{labels.board}</th>
                    <th className={th}>{labels.group}</th>
                    <th className={th}>{labels.year}</th>
                    <th className={th}>{labels.result}</th>
                  </tr>
                </thead>
                <tbody>
                  {eduRows.map((e) => (
                    <tr key={e.id}>
                      <td className={td}>{e.exam || e.degree || ""}</td>
                      <td className={td}>{e.board || e.school || ""}</td>
                      <td className={td}>{e.group || e.field || ""}</td>
                      <td className={td}>{e.year || e.end || e.start || ""}</td>
                      <td className={td}>{e.result || e.description || ""}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          )),
      experience: (hasExp && (
            <section>
              <SectionTitle accent={accent}>{labels.experience}</SectionTitle>
              <div className="mt-2 space-y-3">
                {data.experience.filter((e) => e.role || e.company).map((e) => (
                  <div key={e.id}>
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="min-w-0 text-[12.5px] font-bold leading-snug text-slate-900">{e.role || "Role"}{e.company ? <span className="font-normal text-slate-600"> — {e.company}</span> : null}</p>
                      <p className="shrink-0 whitespace-nowrap text-[10.5px] tabular-nums text-slate-500">{dateRange(e.start, e.end, e.current, labels.present)}</p>
                    </div>
                    <Bullets text={e.description} accent={accent} />
                  </div>
                ))}
              </div>
            </section>
          )),
      projects: (projectsBlock()),
      skills: (data.skills.length > 0 && (
            <section>
              <SectionTitle accent={accent}>{labels.skills}</SectionTitle>
              <p className="mt-2 text-[12px] leading-relaxed text-slate-700">{data.skills.join(" • ")}</p>
            </section>
          )),
      languages: (data.languages.length > 0 && (
            <section>
              <SectionTitle accent={accent}>{labels.languages}</SectionTitle>
              <p className="mt-2 text-[12px] leading-relaxed text-slate-700">{data.languages.join(" • ")}</p>
            </section>
          )),
      references: (refs.length > 0 && (
            <section>
              <SectionTitle accent={accent}>{labels.references}</SectionTitle>
              <div className="mt-2.5 grid grid-cols-2 gap-4">
                {refs.map((r) => (
                  <div key={r.id} className="text-[11px] leading-relaxed text-slate-700">
                    {r.name && <p className="font-bold text-slate-900">{r.name}</p>}
                    {r.designation && <p>{r.designation}</p>}
                    {r.organization && <p className="break-words">{r.organization}</p>}
                    {r.phone && <p className="break-words">{r.phone}</p>}
                    {r.email && <p className="break-all">{r.email}</p>}
                  </div>
                ))}
              </div>
            </section>
          )),
    };
    const bdOrder = isDefaultOrder
      ? ["summary", "bd", "education", "experience", "projects", "skills", "languages", "references", ...order.filter((id) => id.startsWith("custom:"))]
      : order;
    const bdRendered = bdOrder
      .filter((id) => !hidden.has(id))
      .map((id) => ({ id, node: id.startsWith("custom:") ? customBlock(id.slice("custom:".length)) : bdSectionNodes[id] }))
      .filter((x) => x.node);
    return (
      <div id={printId} className="min-h-[297mm] bg-white qc-cv-paper p-8 text-left shadow-xl [print-color-adjust:exact]" style={{ width: "210mm", ...fontStyle }}>
        <header className="flex items-start justify-between gap-4 border-b-2 pb-4" style={{ borderColor: accent }}>
          <div className="min-w-0 flex-1">
            <p className="text-[24px] font-bold leading-tight text-slate-900">{name}</p>
            {data.title && <p className={`mt-1 text-[12px] font-semibold ${trackCls(data.title, "tracking-wider")}`} style={{ color: accent }}>{data.title}</p>}
            {contact && <p className="mt-2 text-[11px] leading-relaxed text-slate-600">{contact}</p>}
          </div>
          <Photo src={photo} className="h-24 w-24 rounded-md border border-slate-200" />
        </header>

        <div className="mt-5 space-y-5">
          {bdRendered.map(({ id, node }) => <div key={id}>{node}</div>)}

          <section>
            <SectionTitle accent={accent}>{labels.declaration}</SectionTitle>
            <p className="mt-2 text-[12px] leading-relaxed text-slate-700">{decl}</p>
            <div className="mt-10 flex items-end justify-between gap-6">
              <div>
                <p className="text-[10.5px] text-slate-500">{labels.signature}</p>
                <div className="mt-8 h-px w-40 bg-slate-400" />
                <p className="mt-1 text-[11px] font-semibold text-slate-800">{name}</p>
              </div>
              <p className="text-[10.5px] text-slate-600">{language === "bn" ? "তারিখ: ____/____/________" : "Date: ____/____/________"}</p>
            </div>
          </section>
        </div>
      </div>
    );
  }

  /* ---------- PROFESSIONAL (default) ---------- */

  if (data.template === "creative-dark") {
    return (
      <div id={printId} className="min-h-[297mm] bg-white qc-cv-paper text-left shadow-xl [print-color-adjust:exact]" style={{ width: "210mm", ...fontStyle }}>
        <header className="px-10 py-8 text-white [print-color-adjust:exact]" style={{ backgroundColor: "#1f2937", borderBottom: `4px solid ${accent}` }}>
          <div className="flex items-center gap-5">
            {photo && <img src={photo} alt="" className="h-20 w-20 rounded-full border-2 border-white/30 object-cover" />}
            <div>
              <p className="text-[28px] font-bold leading-tight">{name}</p>
              {data.title && <p className="mt-1 text-[13px] font-semibold uppercase tracking-[0.18em]" style={{ color: accent }}>{data.title}</p>}
              {contact && <p className="mt-2 text-[11px] text-slate-300">{contact}</p>}
            </div>
          </div>
        </header>
        <div className="space-y-6 p-10">
          {profileBlock()}
          {experienceBlock()}
          {educationBlock()}
          {projectsBlock()}
          <div className="grid grid-cols-2 gap-6">
            {skillsBlock()}
            {languagesBlock()}
          </div>
          {referencesBlock()}
        </div>
      </div>
    );
  }

  if (data.template === "minimal-serif") {
    return (
      <div id={printId} className="min-h-[297mm] bg-white qc-cv-paper p-10 text-left shadow-xl [print-color-adjust:exact]" style={{ width: "210mm", ...fontStyle, fontFamily: '"Noto Serif Bengali", Georgia, "Times New Roman", serif' }}>
        <header className="border-b border-slate-300 pb-5 text-center">
          {photo && <img src={photo} alt="" className="mx-auto mb-3 h-20 w-20 rounded-full object-cover" />}
          <p className="text-[28px] font-bold leading-tight text-slate-900">{name}</p>
          {data.title && <p className="mt-2 text-[12px] uppercase tracking-[0.2em] text-slate-600">{data.title}</p>}
          {contact && <p className="mt-2 text-[11px] text-slate-500">{contact}</p>}
        </header>
        <div className="mt-6 space-y-6">
          {profileBlock(true)}
          {experienceBlock()}
          {educationBlock()}
          {projectsBlock()}
          {referencesBlock()}
          <div className="grid grid-cols-2 gap-6">
            {skillsBlock()}
            {languagesBlock()}
          </div>
        </div>
      </div>
    );
  }

  if (data.template === "bd-govt-2") {
    const rows = [
      [labels.fatherName, data.bd?.fatherName], [labels.motherName, data.bd?.motherName],
      [labels.dateOfBirth, data.bd?.dateOfBirth], [labels.nationality, data.bd?.nationality],
      [labels.religion, data.bd?.religion], [labels.maritalStatus, data.bd?.maritalStatus],
      [labels.presentAddress, data.bd?.presentAddress], [labels.permanentAddress, data.bd?.permanentAddress],
    ].filter(([,v]) => String(v||"").trim());
    // Hidden always applies; order applies when changed from default,
    // otherwise keep the official BD sequence.
    const bdSectionNodes: Record<string, React.ReactNode> = {
      summary: (data.summary || data.careerObjective) && <section><SectionTitle accent={accent}>{labels.careerObjective}</SectionTitle><p className="mt-2 text-[12px] leading-relaxed text-slate-700">{data.summary || data.careerObjective}</p></section>,
      bd: rows.length > 0 && <section><SectionTitle accent={accent}>{labels.personalDetails}</SectionTitle><div className="mt-2 grid grid-cols-1 gap-1">{rows.map(([k,v]) => <div key={String(k)} className="grid grid-cols-[180px_1fr] gap-2 text-[11px]"><span className="font-semibold text-slate-700">{k}</span><span className="text-slate-700">{String(v)}</span></div>)}</div></section>,
      education: educationBlock(),
      experience: experienceBlock(),
      projects: projectsBlock(),
      skills: skillsBlock(),
      languages: languagesBlock(),
      references: referencesBlock(),
    };
    const bdOrder = isDefaultOrder
      ? ["summary", "bd", "education", "experience", "projects", "skills", "languages", "references", ...order.filter((id) => id.startsWith("custom:"))]
      : order;
    const bdRendered = bdOrder
      .filter((id) => !hidden.has(id))
      .map((id) => ({ id, node: id.startsWith("custom:") ? customBlock(id.slice("custom:".length)) : bdSectionNodes[id] }))
      .filter((x) => x.node);
    return (
      <div id={printId} className="min-h-[297mm] bg-white qc-cv-paper p-10 text-left shadow-xl [print-color-adjust:exact]" style={{ width: "210mm", ...fontStyle }}>
        <header className="border-b-2 pb-4" style={{ borderColor: accent }}>
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[24px] font-bold text-slate-900">{name}</p>
              {data.title && <p className="mt-1 text-[12px] font-semibold uppercase tracking-[0.14em]" style={{ color: accent }}>{data.title}</p>}
              {contact && <p className="mt-2 text-[11px] text-slate-600">{contact}</p>}
            </div>
            {photo && <img src={photo} alt="" className="h-24 w-20 rounded object-cover border border-slate-200" />}
          </div>
        </header>
        <div className="mt-5 space-y-5">
          {bdRendered.map(({ id, node }) => <div key={id}>{node}</div>)}
          {(data.declaration || true) && <section><SectionTitle accent={accent}>{labels.declaration}</SectionTitle><p className="mt-2 text-[12px] leading-relaxed text-slate-700">{data.declaration || (data.language==="bn"?"আমি এতদ্বারা ঘোষণা করছি যে, উপরে প্রদত্ত সকল তথ্য আমার জ্ঞান ও বিশ্বাসমতে সত্য ও সঠিক।":"I hereby declare that all the information stated above is true and correct to the best of my knowledge and belief.")}</p><p className="mt-6 text-[12px] font-semibold text-slate-900">{labels.signature}: {name}</p></section>}
        </div>
      </div>
    );
  }

  if (data.template === "bank-modern") {
    return (
      <div id={printId} className="min-h-[297mm] bg-white qc-cv-paper text-left shadow-xl [print-color-adjust:exact]" style={{ width: "210mm", ...fontStyle }}>
        <header className="px-10 py-7 text-white [print-color-adjust:exact]" style={{ backgroundColor: accent }}>
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-[26px] font-bold leading-tight">{name}</p>
              {data.title && <p className="mt-1 text-[12px] uppercase tracking-[0.16em] text-white/90">{data.title}</p>}
            </div>
            {photo && <img src={photo} alt="" className="h-20 w-20 rounded-md border-2 border-white/30 object-cover bg-white" />}
          </div>
          {contact && <p className="mt-3 text-[10.5px] text-white/90">{contact}</p>}
        </header>
        <div className="space-y-6 p-10">
          {(data.summary || data.careerObjective) && <section><SectionTitle accent={accent}>{labels.profile}</SectionTitle><p className="mt-2 text-[12px] leading-relaxed text-slate-700">{data.summary || data.careerObjective}</p></section>}
          {experienceBlock()}
          {educationBlock()}
          {projectsBlock()}
          <div className="grid grid-cols-2 gap-6">{skillsBlock()}{languagesBlock()}</div>
          {referencesBlock()}
        </div>
      </div>
    );
  }
  return (
    <div id={printId} className="min-h-[297mm] bg-white qc-cv-paper p-10 text-left shadow-xl [print-color-adjust:exact]" style={{ width: "210mm", ...fontStyle }}>
      <header className="border-b-2 pb-4 text-center" style={{ borderColor: accent }}>
        <Photo src={photo} className="mx-auto mb-3 h-20 w-20 rounded-full" />
        <p className="text-[26px] font-bold leading-tight text-slate-900">{name}</p>
        {data.title && <p className={`mt-1 text-[13px] font-semibold ${trackCls(data.title, "tracking-widest")}`} style={{ color: accent }}>{data.title}</p>}
        {contact && <p className="mt-2 text-[11.5px] text-slate-500">{contact}</p>}
      </header>
      <div className="mt-6 space-y-6">
        {order.map((id) => {
          if (hidden.has(id)) return null;
          if (id === "summary") return <div key={id}>{profileBlock(true)}</div>;
          if (id === "experience") return <div key={id}>{experienceBlock()}</div>;
          if (id === "education") return <div key={id}>{educationBlock()}</div>;
          if (id === "projects") return <div key={id}>{projectsBlock()}</div>;
          if (id === "skills") return <div key={id}>{skillsBlock()}</div>;
          if (id === "languages") return <div key={id}>{languagesBlock()}</div>;
          if (id === "references") return <div key={id}>{referencesBlock()}</div>;
          if (id.startsWith("custom:")) return customBlock(id.slice("custom:".length));
          return null;
        })}
      </div>
    </div>
  );
}
