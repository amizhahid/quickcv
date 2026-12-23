import type { CVData } from "@/lib/cv";

function dateRange(start: string, end: string, current?: boolean): string {
  if (!start && !end && !current) return "";
  if (current) return `${start || "…"} — Present`;
  if (start && end) return `${start} — ${end}`;
  return start || end || "";
}

function Bullets({ text, light }: { text: string; light?: boolean }) {
  const lines = text.split("\n").map((l) => l.trim()).filter(Boolean);
  if (lines.length === 0) return null;
  if (lines.length === 1 && !light) return <p className="mt-1 text-[12px] leading-relaxed text-slate-600">{lines[0]}</p>;
  return (
    <ul className={`mt-1 space-y-0.5 text-[12px] leading-relaxed ${light ? "text-white/85" : "text-slate-600"}`}>
      {lines.map((line, i) => (
        <li key={i} className="flex gap-1.5">
          <span aria-hidden>•</span>
          <span>{line.replace(/^[-•]\s*/, "")}</span>
        </li>
      ))}
    </ul>
  );
}

function SectionTitle({ children, accent, light, center }: { children: string; accent: string; light?: boolean; center?: boolean }) {
  return (
    <h3
      className={`text-[11px] font-bold uppercase tracking-[0.18em] ${center ? "text-center" : ""} ${light ? "text-white" : ""}`}
      style={light ? undefined : { color: accent }}
    >
      {children}
      {!light && <span className={`mt-1 block h-0.5 w-8 ${center ? "mx-auto" : ""}`} style={{ backgroundColor: accent }} />}
    </h3>
  );
}

export default function CVPreview({ data, printArea = false }: { data: CVData; printArea?: boolean }) {
  const printId = printArea ? "cv-print" : undefined;
  const accent = data.accent;
  const contact = [data.email, data.phone, data.location, data.website].filter(Boolean).join("  ·  ");
  const hasExp = data.experience.some((e) => e.role || e.company);
  const hasEdu = data.education.some((e) => e.school);
  const name = data.fullName || "Your Name";

  const experienceBlock = (light?: boolean) =>
    hasExp && (
      <section>
        <SectionTitle accent={accent} light={light}>Experience</SectionTitle>
        <div className="mt-3 space-y-4">
          {data.experience.filter((e) => e.role || e.company).map((e) => (
            <div key={e.id}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                <p className={`text-[13px] font-bold ${light ? "text-white" : "text-slate-900"}`}>{e.role || "Role"}</p>
                <p className={`text-[11px] ${light ? "text-white/70" : "text-slate-500"}`}>{dateRange(e.start, e.end, e.current)}</p>
              </div>
              {e.company && <p className="text-[12px] font-medium" style={{ color: light ? "#fff" : accent }}>{e.company}</p>}
              <Bullets text={e.description} light={light} />
            </div>
          ))}
        </div>
      </section>
    );

  const educationBlock = (light?: boolean) =>
    hasEdu && (
      <section>
        <SectionTitle accent={accent} light={light}>Education</SectionTitle>
        <div className="mt-3 space-y-3">
          {data.education.filter((e) => e.school).map((e) => (
            <div key={e.id}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                <p className={`text-[13px] font-bold ${light ? "text-white" : "text-slate-900"}`}>{e.school}</p>
                <p className={`text-[11px] ${light ? "text-white/70" : "text-slate-500"}`}>{dateRange(e.start, e.end)}</p>
              </div>
              <p className={`text-[12px] ${light ? "text-white/85" : "text-slate-600"}`}>
                {[e.degree, e.field].filter(Boolean).join(", ")}
              </p>
              <Bullets text={e.description} light={light} />
            </div>
          ))}
        </div>
      </section>
    );

  const projectsBlock = (light?: boolean) =>
    data.projects.some((p) => p.name) && (
      <section>
        <SectionTitle accent={accent} light={light}>Projects</SectionTitle>
        <div className="mt-3 space-y-3">
          {data.projects.filter((p) => p.name).map((p) => (
            <div key={p.id}>
              <p className={`text-[13px] font-bold ${light ? "text-white" : "text-slate-900"}`}>
                {p.name}
                {p.link && <span className="ml-2 text-[11px] font-normal" style={{ color: light ? "#fff" : accent }}>{p.link}</span>}
              </p>
              <Bullets text={p.description} light={light} />
            </div>
          ))}
        </div>
      </section>
    );

  const skillsBlock = (light?: boolean) =>
    data.skills.length > 0 && (
      <section>
        <SectionTitle accent={accent} light={light}>Skills</SectionTitle>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {data.skills.map((s, i) => (
            <span
              key={i}
              className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${light ? "bg-white/15 text-white" : "bg-slate-100 text-slate-700"}`}
              style={light ? undefined : { boxShadow: `inset 0 0 0 1px ${accent}33` }}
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
        <SectionTitle accent={accent} light={light}>Languages</SectionTitle>
        <ul className={`mt-2 space-y-1 text-[12px] ${light ? "text-white/85" : "text-slate-600"}`}>
          {data.languages.map((l, i) => (
            <li key={i}>• {l}</li>
          ))}
        </ul>
      </section>
    );

  /* ---------- MODERN (sidebar) ---------- */
  if (data.template === "modern") {
    return (
      <div
        id={printId}
        className="grid min-h-[297mm] w-full grid-cols-[32%_1fr] bg-white text-left shadow-xl [print-color-adjust:exact]"
        style={{ width: "210mm" }}
      >
        <aside className="p-7 text-white" style={{ backgroundColor: accent }}>
          <p className="text-[22px] font-bold leading-tight">{name}</p>
          {data.title && <p className="mt-1 text-[12px] font-medium uppercase tracking-wider text-white/80">{data.title}</p>}
          {contact && (
            <div className="mt-6">
              <SectionTitle accent="#fff" light>Contact</SectionTitle>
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
          {data.summary && (
            <section>
              <SectionTitle accent={accent}>Profile</SectionTitle>
              <p className="mt-2 text-[12px] leading-relaxed text-slate-600">{data.summary}</p>
            </section>
          )}
          {experienceBlock()}
          {educationBlock()}
          {projectsBlock()}
        </div>
      </div>
    );
  }

  /* ---------- MINIMAL ---------- */
  if (data.template === "minimal") {
    return (
      <div id={printId} className="min-h-[297mm] bg-white p-10 text-left shadow-xl [print-color-adjust:exact]" style={{ width: "210mm" }}>
        <p className="font-serif text-[26px] font-semibold text-slate-900">{name}</p>
        {data.title && <p className="mt-1 text-[12px] uppercase tracking-[0.25em]" style={{ color: accent }}>{data.title}</p>}
        {contact && <p className="mt-3 text-[11.5px] text-slate-500">{contact}</p>}
        <div className="mt-8 space-y-7">
          {data.summary && (
            <section>
              <SectionTitle accent={accent}>Profile</SectionTitle>
              <p className="mt-2 max-w-xl text-[12.5px] leading-relaxed text-slate-600">{data.summary}</p>
            </section>
          )}
          {experienceBlock()}
          {educationBlock()}
          {projectsBlock()}
          <div className="grid grid-cols-2 gap-6">
            {skillsBlock()}
            {languagesBlock()}
          </div>
        </div>
      </div>
    );
  }

  /* ---------- PROFESSIONAL (default) ---------- */
  return (
    <div id={printId} className="min-h-[297mm] bg-white p-10 text-left shadow-xl [print-color-adjust:exact]" style={{ width: "210mm" }}>
      <header className="border-b-2 pb-4 text-center" style={{ borderColor: accent }}>
        <p className="text-[26px] font-bold leading-tight text-slate-900">{name}</p>
        {data.title && <p className="mt-1 text-[13px] font-semibold uppercase tracking-widest" style={{ color: accent }}>{data.title}</p>}
        {contact && <p className="mt-2 text-[11.5px] text-slate-500">{contact}</p>}
      </header>
      <div className="mt-6 space-y-6">
        {data.summary && (
          <section>
            <SectionTitle accent={accent} center>Profile</SectionTitle>
            <p className="mx-auto mt-2 max-w-2xl text-center text-[12.5px] leading-relaxed text-slate-600">{data.summary}</p>
          </section>
        )}
        {experienceBlock()}
        {educationBlock()}
        {projectsBlock()}
        <div className="grid grid-cols-2 gap-6">
          {skillsBlock()}
          {languagesBlock()}
        </div>
      </div>
    </div>
  );
}
