import { Document, Image as PdfImage, Link, Page, StyleSheet, Text, View } from "@react-pdf/renderer";
import { cloneElement, isValidElement, type ReactElement, type ReactNode } from "react";
import type { CVData } from "@/lib/cv";
import { cvLabels } from "@/lib/i18n";
import { BENGALI_SANS_FAMILY, BENGALI_SERIF_FAMILY, containsBengali, cvNeedsBengaliFont, splitScriptRuns } from "@/lib/pdf/fonts";

const INK = "#0f172a";
const BODY = "#475569";
const MUTED = "#64748b";
const FAINT = "#94a3b8";
const CHIP_BG = "#f8fafc";
const CHIP_TX = "#334155";
const RULE = "#e2e8f0";

type FontRoles = {
  sans: string;
  serif: string;
  bengali: boolean;
};

export function makeFontRoles(needsBengali: boolean, pref: "sans" | "serif" = "sans"): FontRoles {
  if (needsBengali) {
    const family = pref === "serif" ? BENGALI_SERIF_FAMILY : BENGALI_SANS_FAMILY;
    return { sans: family, serif: family, bengali: true };
  }
  return {
    sans: pref === "serif" ? "Times-Roman" : "Helvetica",
    serif: pref === "serif" ? "Times-Bold" : "Times-Bold",
    bengali: false,
  };
}

/**
 * Bengali runs use the embedded Noto font (with letter-spacing / case
 * transforms suppressed — tracking breaks the matra line). Latin runs keep
 * the template's designed font, so PT/ES/FR accented text is unchanged.
 */
function bengaliStyle(st: Record<string, unknown>, roles: FontRoles): Record<string, unknown> {
  const ff = String(st.fontFamily ?? "");
  const bold = /Bold/i.test(ff) || st.fontWeight === "bold" || Number(st.fontWeight) >= 600;
  const serif = /^Times/i.test(ff);
  const rest: Record<string, unknown> = { ...st };
  delete rest.letterSpacing;
  delete rest.textTransform;
  return {
    ...rest,
    fontFamily: serif ? roles.serif : roles.sans,
    fontWeight: bold ? 700 : 400,
    letterSpacing: 0,
    textTransform: "none",
  };
}

function T({ roles, st, children }: { roles: FontRoles; st: Record<string, unknown>; children: string }) {
  const text = String(children ?? "");
  if (!roles.bengali || !containsBengali(text)) {
    return <Text style={st as never}>{text}</Text>;
  }
  const runs = splitScriptRuns(text);
  if (runs.length === 1) {
    return <Text style={bengaliStyle(st, roles) as never}>{text}</Text>;
  }
  return (
    <Text style={st as never}>
      {runs.map((run, i) =>
        run.kind === "bengali" ? (
          <Text key={i} style={bengaliStyle(st, roles) as never}>{run.text}</Text>
        ) : (
          <Text key={i} style={st as never}>{run.text}</Text>
        ),
      )}
    </Text>
  );
}

function dateRange(start: string, end: string, current?: boolean, present = "Present"): string {
  if (!start && !end && !current) return "";
  if (current) return `${start || "…"} — ${present}`;
  if (start && end) return `${start} — ${end}`;
  return start || end || "";
}

/** @react-pdf image source for an uploaded photo (data URL or https URL). */
function photoSrc(photo: string): string | { data: Buffer; format: "jpg" | "png" } | undefined {
  if (!photo) return undefined;
  const match = photo.match(/^data:image\/(jpeg|png);base64,(.+)$/);
  if (match) {
    return { data: Buffer.from(match[2], "base64"), format: match[1] === "png" ? "png" : "jpg" };
  }
  return undefined;
}

function chunkArray<T>(items: T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < items.length; i += size) out.push(items.slice(i, i + size));
  return out;
}

function bulletLines(text: string): string[] {
  return text
    .split("\n")
    .map((l) => l.trim().replace(/^[-•]\s*/, ""))
    .filter(Boolean);
}

function safeHttpsUrl(value: string): string | undefined {
  const v = value.trim();
  if (!v || /\s/.test(v)) return undefined;
  if (/^https?:\/\//i.test(v)) return v;
  if (/^[\w-]+(\.[\w-]+)+(\/\S*)?$/.test(v)) return `https://${v}`;
  return undefined;
}

type ContactItem = { kind: "email" | "phone" | "location" | "website"; label: string; href?: string };

function contactItems(data: CVData): ContactItem[] {
  const items: ContactItem[] = [];
  if (data.email.trim()) items.push({ kind: "email", label: data.email.trim(), href: `mailto:${data.email.trim()}` });
  if (data.phone.trim()) items.push({ kind: "phone", label: data.phone.trim(), href: `tel:${data.phone.trim().replace(/[\s()/-]/g, "")}` });
  if (data.location.trim()) items.push({ kind: "location", label: data.location.trim() });
  if (data.website.trim()) items.push({ kind: "website", label: data.website.trim(), href: safeHttpsUrl(data.website) });
  return items;
}

function makeStyles(accent: string, bold = false) {
  return StyleSheet.create({
    // Generic blocks
    section: { marginTop: 17 },
    sectionTitle: {
      fontFamily: "Helvetica-Bold",
      fontSize: bold ? 10.5 : 9.5,
      letterSpacing: 1.7,
      textTransform: "uppercase",
      color: accent,
    },
    // Bold template stacks the heading above a short accent bar instead of a full-width hairline.
    titleRow: bold ? { flexDirection: "column", alignItems: "flex-start" } : { flexDirection: "row", alignItems: "center" },
    sectionRule: bold
      ? { width: 24, height: 2, backgroundColor: accent, marginTop: 3 }
      : { flexGrow: 1, height: 0.75, backgroundColor: RULE, marginLeft: 8 },
    centerRule: { width: 23, height: 2, backgroundColor: accent, marginTop: 4, alignSelf: "center" },
    entry: { marginTop: 10 },
    entryHead: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" },
    entryTitle: { fontFamily: "Helvetica-Bold", fontSize: 11, color: INK, lineHeight: 1.25, flexShrink: 1 },
    entryDate: { fontSize: 9, color: MUTED, marginLeft: 12, flexShrink: 0 },
    entryOrg: { fontFamily: "Helvetica-Bold", fontSize: 9.5, color: accent, marginTop: 1 },
    entryMeta: { fontSize: 9.5, color: BODY, marginTop: 1, lineHeight: 1.4 },
    projectLink: { fontSize: 9, color: accent, marginLeft: 8, textDecoration: "none", flexShrink: 1, textAlign: "right" },
    bullets: { marginTop: 4 },
    bulletRow: { flexDirection: "row", alignItems: "flex-start", marginTop: 2 },
    bulletDot: { width: 10, fontSize: 9.5, lineHeight: 1.45, color: accent },
    bulletText: { flex: 1, fontSize: 9.5, lineHeight: 1.45, color: BODY },
    bulletPara: { fontSize: 9.5, lineHeight: 1.45, color: BODY, marginTop: 3 },
    bulletDotLight: { width: 10, fontSize: 9.5, lineHeight: 1.45, color: "#f1f5f9" },
    bulletTextLight: { flex: 1, fontSize: 9.5, lineHeight: 1.45, color: "#f1f5f9" },
    summary: { fontSize: 10, lineHeight: 1.5, color: BODY, marginTop: 7 },
    // Skills / languages
    chipRow: { flexDirection: "row", flexWrap: "wrap", marginTop: 7 },
    chip: {
      backgroundColor: CHIP_BG,
      borderWidth: 0.75,
      borderColor: RULE,
      borderRadius: 3,
      paddingHorizontal: 6,
      paddingVertical: 2.5,
      marginRight: 5,
      marginBottom: 5,
    },
    chipText: { fontFamily: "Helvetica-Bold", fontSize: 8.5, color: CHIP_TX },
    chipLight: {
      borderWidth: 0.75,
      borderColor: "#ffffff66",
      borderRadius: 3,
      paddingHorizontal: 6,
      paddingVertical: 2.5,
      marginRight: 5,
      marginBottom: 5,
    },
    chipTextLight: { fontFamily: "Helvetica", fontSize: 9, color: "#ffffff" },
    langItem: { flexDirection: "row", marginTop: 3 },
    langText: { fontSize: 9.5, lineHeight: 1.45, color: BODY },
    langTextLight: { fontSize: 9.5, lineHeight: 1.45, color: "#f1f5f9" },
    // Professional header
    proPage: { paddingTop: 34, paddingBottom: 34, paddingLeft: 38, paddingRight: 38, backgroundColor: "#ffffff" },
    proHeader: { alignItems: "center", borderBottomWidth: 2, borderBottomColor: accent, paddingBottom: 11 },
    proName: { fontFamily: "Helvetica-Bold", fontSize: 24, lineHeight: 1.15, color: INK, textAlign: "center" },
    proTitle: {
      fontFamily: "Helvetica-Bold",
      fontSize: 10.5,
      letterSpacing: 2.2,
      textTransform: "uppercase",
      color: accent,
      textAlign: "center",
      marginTop: 4,
    },
    contactRow: { flexDirection: "row", flexWrap: "wrap", justifyContent: "center", marginTop: 7 },
    contactText: { fontSize: 9.5, color: MUTED },
    contactLink: { fontSize: 9.5, color: BODY, textDecoration: "none" },
    contactSep: { fontSize: 9.5, color: FAINT, marginHorizontal: 5 },
    proSummary: { fontSize: 10, lineHeight: 1.5, color: BODY, textAlign: "center", marginTop: 7, maxWidth: 470, alignSelf: "center" },
    centerTitleWrap: { alignItems: "center" },
    twoCol: { flexDirection: "row", marginTop: 17 },
    twoColLeft: { width: "50%", paddingRight: 18 },
    twoColRight: { width: "50%" },
    // Minimal
    minPage: { paddingTop: 40, paddingBottom: 40, paddingLeft: 42, paddingRight: 42, backgroundColor: "#ffffff" },
    minName: { fontFamily: "Times-Bold", fontSize: 25, lineHeight: 1.15, color: INK },
    minTitle: {
      fontFamily: "Helvetica-Bold",
      fontSize: 10,
      letterSpacing: 2.8,
      textTransform: "uppercase",
      color: accent,
      marginTop: 5,
    },
    minContact: { fontSize: 9.5, color: MUTED, marginTop: 9 },
    minSummary: { fontSize: 10.5, lineHeight: 1.55, color: BODY, marginTop: 7, maxWidth: 440 },
    // Modern sidebar — fixed/absolute so it repeats cleanly if a long CV
    // flows to page 2 (instead of leaving an empty coloured column).
    modernPage: { backgroundColor: "#ffffff" },
    sidebar: {
      position: "absolute",
      top: 0,
      left: 0,
      bottom: 0,
      width: 191,
      backgroundColor: accent,
      paddingTop: 26,
      paddingBottom: 26,
      paddingLeft: 23,
      paddingRight: 23,
    },
    sidebarName: { fontFamily: "Helvetica-Bold", fontSize: 20, lineHeight: 1.25, color: "#ffffff" },
    sidebarTitle: {
      fontFamily: "Helvetica-Bold",
      fontSize: 9,
      letterSpacing: 1.4,
      textTransform: "uppercase",
      color: "#e2e8f0",
      marginTop: 4,
      lineHeight: 1.4,
    },
    sidebarSection: { marginTop: 20 },
    sidebarTitleText: { fontFamily: "Helvetica-Bold", fontSize: 9.5, letterSpacing: 1.7, textTransform: "uppercase", color: "#ffffff" },
    sidebarRule: { flexGrow: 1, height: 0.75, backgroundColor: "#ffffff66", marginLeft: 8 },
    sidebarContactItem: { fontSize: 9.5, lineHeight: 1.5, color: "#f1f5f9", marginTop: 4 },
    sidebarLink: { fontSize: 9.5, lineHeight: 1.5, color: "#ffffff", textDecoration: "none", marginTop: 4 },
    mainCol: { marginLeft: 191, paddingTop: 26, paddingBottom: 26, paddingLeft: 24, paddingRight: 24 },
    // Photos
    photoCircle: { width: 64, height: 64, borderRadius: 32 },
    photoSidebar: { width: 76, height: 76, borderRadius: 38, borderWidth: 2, borderColor: "#ffffff80", marginBottom: 12 },
    photoSquare: { width: 52, height: 52, borderRadius: 6 },
    // Executive
    execPage: { paddingTop: 36, paddingBottom: 36, paddingLeft: 40, paddingRight: 40, backgroundColor: "#ffffff" },
    execName: { fontFamily: "Times-Bold", fontSize: 26, lineHeight: 1.15, color: INK },
    execTitle: {
      fontFamily: "Helvetica-Bold",
      fontSize: 10,
      letterSpacing: 2.6,
      textTransform: "uppercase",
      color: accent,
      marginTop: 5,
    },
    // Creative
    creativePage: { backgroundColor: "#ffffff", paddingTop: 0, paddingBottom: 0, paddingLeft: 0, paddingRight: 0 },
    creativeBand: {
      backgroundColor: accent,
      paddingTop: 24,
      paddingBottom: 24,
      paddingLeft: 30,
      paddingRight: 30,
      flexDirection: "row",
      alignItems: "center",
    },
    creativeBody: { paddingTop: 24, paddingBottom: 30, paddingLeft: 30, paddingRight: 30 },
    creativeName: { fontFamily: "Helvetica-Bold", fontSize: 23, lineHeight: 1.2, color: "#ffffff" },
    creativeTitle: {
      fontFamily: "Helvetica-Bold",
      fontSize: 10,
      letterSpacing: 2,
      textTransform: "uppercase",
      color: "#e2e8f0",
      marginTop: 4,
    },
    creativeContact: { fontSize: 9.5, lineHeight: 1.5, color: "#f1f5f9", marginTop: 7 },
    // Compact
    compactPage: { paddingTop: 28, paddingBottom: 28, paddingLeft: 32, paddingRight: 32, backgroundColor: "#ffffff" },
    compactName: { fontFamily: "Helvetica-Bold", fontSize: 19, lineHeight: 1.2, color: INK },
    compactTitle: {
      fontFamily: "Helvetica-Bold",
      fontSize: 9.5,
      letterSpacing: 1.6,
      textTransform: "uppercase",
      color: BODY,
      marginTop: 3,
    },
    compactContact: { fontSize: 9, color: MUTED, marginTop: 5 },
    compactInline: { fontSize: 9.5, lineHeight: 1.5, color: BODY, marginTop: 11 },
    compactInlineStrong: { fontFamily: "Helvetica-Bold", color: INK },
    // Timeline — dates in a left rail, guide line on the entry body
    timelinePage: { paddingTop: 36, paddingBottom: 36, paddingLeft: 40, paddingRight: 40, backgroundColor: "#ffffff" },
    timelineName: { fontFamily: "Helvetica-Bold", fontSize: 25, lineHeight: 1.15, color: INK },
    timelineTitle: {
      fontFamily: "Helvetica-Bold",
      fontSize: 10,
      letterSpacing: 2,
      textTransform: "uppercase",
      color: accent,
      marginTop: 4,
    },
    tlRow: { flexDirection: "row" },
    tlDate: { width: 86, paddingTop: 10, paddingRight: 8 },
    tlDateText: { fontSize: 9, color: MUTED, lineHeight: 1.35 },
    tlBody: { flex: 1, borderLeftWidth: 1, borderLeftColor: accent, paddingLeft: 12, paddingTop: 10 },
    // Bold — thick fixed bar, large left-aligned name, plain-text grids
    boldPage: { paddingTop: 42, paddingBottom: 34, paddingLeft: 40, paddingRight: 40, backgroundColor: "#ffffff" },
    boldBar: { position: "absolute", top: 0, left: 0, right: 0, height: 9, backgroundColor: accent },
    boldName: { fontFamily: "Helvetica-Bold", fontSize: 29, lineHeight: 1.1, color: INK },
    boldTitle: {
      fontFamily: "Helvetica-Bold",
      fontSize: 10.5,
      letterSpacing: 2,
      textTransform: "uppercase",
      color: accent,
      marginTop: 6,
    },
    boldContact: { fontSize: 9.5, color: BODY, marginTop: 8 },
    gridWrap: { flexDirection: "row", flexWrap: "wrap", marginTop: 6 },
    gridItem: { width: "33.33%", paddingRight: 8, marginTop: 2 },
  });
}

type Styles = ReturnType<typeof makeStyles>;

function SectionTitle({ s, roles, children, light = false, center = false }: { s: Styles; roles: FontRoles; children: string; light?: boolean; center?: boolean }) {
  const titleStyle = light ? s.sidebarTitleText : s.sectionTitle;
  if (center) {
    return (
      <View style={s.centerTitleWrap} minPresenceAhead={100}>
        <T roles={roles} st={titleStyle}>{children}</T>
        <View style={s.centerRule} />
      </View>
    );
  }
  return (
    <View minPresenceAhead={100} style={s.titleRow}>
      <T roles={roles} st={titleStyle}>{children}</T>
      <View style={light ? s.sidebarRule : s.sectionRule} />
    </View>
  );
}

function Bullets({ s, roles, text, light = false }: { s: Styles; roles: FontRoles; text: string; light?: boolean }) {
  const lines = bulletLines(text);
  if (lines.length === 0) return null;
  if (lines.length === 1 && !light) return <T roles={roles} st={s.bulletPara}>{lines[0]}</T>;
  return (
    <View style={s.bullets}>
      {lines.map((line, i) => (
        <View key={i} style={s.bulletRow}>
          <Text style={light ? s.bulletDotLight : s.bulletDot}>•</Text>
          <T roles={roles} st={light ? s.bulletTextLight : s.bulletText}>{line}</T>
        </View>
      ))}
    </View>
  );
}

function ExperienceBlock({ s, roles, data }: { s: Styles; roles: FontRoles; data: CVData }) {
  const items = data.experience.filter((e) => e.role || e.company);
  if (items.length === 0) return null;
  const labels = cvLabels(data.language);
  const renderEntry = (e: CVData["experience"][number]) => (
    <View key={e.id} style={s.entry} wrap={false}>
      <View style={s.entryHead}>
        <T roles={roles} st={s.entryTitle}>{e.role || "Role"}</T>
        <T roles={roles} st={s.entryDate}>{dateRange(e.start, e.end, e.current, labels.present)}</T>
      </View>
      {e.company ? <T roles={roles} st={s.entryOrg}>{e.company}</T> : null}
      <Bullets s={s} roles={roles} text={e.description} />
    </View>
  );
  const [first, ...rest] = items;
  return (
    <View style={s.section}>
      {/* Heading travels with the first entry — never orphaned at the page bottom. */}
      <View wrap={false}>
        <SectionTitle s={s} roles={roles}>{labels.experience}</SectionTitle>
        {renderEntry(first)}
      </View>
      {rest.map(renderEntry)}
    </View>
  );
}

function EducationBlock({ s, roles, data }: { s: Styles; roles: FontRoles; data: CVData }) {
  const items = data.education.filter((e) => e.school);
  if (items.length === 0) return null;
  const labels = cvLabels(data.language);
  const renderEntry = (e: CVData["education"][number]) => (
    <View key={e.id} style={s.entry} wrap={false}>
      <View style={s.entryHead}>
        <T roles={roles} st={s.entryTitle}>{e.school}</T>
        <T roles={roles} st={s.entryDate}>{dateRange(e.start, e.end)}</T>
      </View>
      {[e.degree, e.field, e.result].filter(Boolean).length > 0 ? (
        <T roles={roles} st={s.entryMeta}>{[e.degree, e.field, e.result].filter(Boolean).join(", ")}</T>
      ) : null}
      <Bullets s={s} roles={roles} text={e.description} />
    </View>
  );
  const [first, ...rest] = items;
  // Small education section stays whole; a long one may break between entries.
  return (
    <View style={s.section} wrap={items.length <= 8 ? false : undefined}>
      <View wrap={false}>
        <SectionTitle s={s} roles={roles}>{labels.education}</SectionTitle>
        {renderEntry(first)}
      </View>
      {rest.map(renderEntry)}
    </View>
  );
}

function ProjectsBlock({ s, roles, data }: { s: Styles; roles: FontRoles; data: CVData }) {
  const items = data.projects.filter((p) => p.name);
  if (items.length === 0) return null;
  const labels = cvLabels(data.language);
  const renderEntry = (p: CVData["projects"][number]) => {
    const href = p.link ? safeHttpsUrl(p.link) : undefined;
    return (
      <View key={p.id} style={s.entry} wrap={false}>
        <View style={s.entryHead}>
          <T roles={roles} st={s.entryTitle}>{p.name}</T>
          {p.link ? (
            href ? (
              <Link src={href} style={s.projectLink}><T roles={roles} st={s.projectLink}>{p.link}</T></Link>
            ) : (
              <T roles={roles} st={s.projectLink}>{p.link}</T>
            )
          ) : null}
        </View>
        <Bullets s={s} roles={roles} text={p.description} />
      </View>
    );
  };
  const [first, ...rest] = items;
  return (
    <View style={s.section} wrap={items.length <= 3 ? false : undefined}>
      <View wrap={false}>
        <SectionTitle s={s} roles={roles}>{labels.projects}</SectionTitle>
        {renderEntry(first)}
      </View>
      {rest.map(renderEntry)}
    </View>
  );
}

function SkillsBlock({ s, roles, data, light = false }: { s: Styles; roles: FontRoles; data: CVData; light?: boolean }) {
  if (data.skills.length === 0) return null;
  return (
    <View wrap={data.skills.length <= 24 ? false : undefined}>
      <SectionTitle s={s} roles={roles} light={light}>{cvLabels(data.language).skills}</SectionTitle>
      <View style={s.chipRow}>
        {data.skills.map((skill, i) => (
          <View key={i} style={light ? s.chipLight : s.chip}>
            <T roles={roles} st={light ? s.chipTextLight : s.chipText}>{skill}</T>
          </View>
        ))}
      </View>
    </View>
  );
}

function LanguagesBlock({ s, roles, data, light = false }: { s: Styles; roles: FontRoles; data: CVData; light?: boolean }) {
  if (data.languages.length === 0) return null;
  return (
    <View wrap={data.languages.length <= 12 ? false : undefined}>
      <SectionTitle s={s} roles={roles} light={light}>{cvLabels(data.language).languages}</SectionTitle>
      <View style={{ marginTop: 5 }}>
        {data.languages.map((lang, i) => (
          <View key={i} style={s.langItem}>
            <Text style={light ? s.bulletDotLight : s.bulletDot}>•</Text>
            <T roles={roles} st={light ? s.langTextLight : s.langText}>{lang}</T>
          </View>
        ))}
      </View>
    </View>
  );
}

function ReferencesBlock({ s, roles, data }: { s: Styles; roles: FontRoles; data: CVData }) {
  const refs = (data.references || []).filter((r) => r.name || r.designation || r.organization || r.phone || r.email);
  if (refs.length === 0) return null;
  const labels = cvLabels(data.language);
  return (
    <View style={s.section} wrap={refs.length <= 4 ? false : undefined}>
      <SectionTitle s={s} roles={roles}>{labels.references}</SectionTitle>
      <View style={{ flexDirection: "row", flexWrap: "wrap", marginTop: 5 }}>
        {refs.map((r, i) => (
          <View key={r.id} wrap={false} style={{ width: "50%", paddingRight: i % 2 === 0 ? 12 : 0, marginBottom: 6 }}>
            {r.name ? <T roles={roles} st={s.entryTitle}>{r.name}</T> : null}
            {r.designation ? <T roles={roles} st={s.entryMeta}>{r.designation}</T> : null}
            {r.organization ? <T roles={roles} st={s.entryMeta}>{r.organization}</T> : null}
            {r.phone ? <T roles={roles} st={s.entryMeta}>{r.phone}</T> : null}
            {r.email ? <T roles={roles} st={s.entryMeta}>{r.email}</T> : null}
          </View>
        ))}
      </View>
    </View>
  );
}

function ContactLine({ s, roles, data }: { s: Styles; roles: FontRoles; data: CVData }) {
  const items = contactItems(data);
  if (items.length === 0) return null;
  return (
    <View style={s.contactRow}>
      {items.map((item, i) => (
        <View key={item.kind} style={{ flexDirection: "row", alignItems: "center" }}>
          {i > 0 ? <Text style={s.contactSep}>·</Text> : null}
          {item.href ? (
            <Link src={item.href} style={s.contactLink}><T roles={roles} st={s.contactLink}>{item.label}</T></Link>
          ) : (
            <T roles={roles} st={s.contactText}>{item.label}</T>
          )}
        </View>
      ))}
    </View>
  );
}

function TimelineRow({ s, roles, date, children }: { s: Styles; roles: FontRoles; date: string; children: ReactNode }) {
  return (
    <View style={s.tlRow} wrap={false}>
      <View style={s.tlDate}>{date ? <T roles={roles} st={s.tlDateText}>{date}</T> : null}</View>
      <View style={s.tlBody}>{children}</View>
    </View>
  );
}

function TimelineExperience({ s, roles, data }: { s: Styles; roles: FontRoles; data: CVData }) {
  const items = data.experience.filter((e) => e.role || e.company);
  if (items.length === 0) return null;
  const labels = cvLabels(data.language);
  const renderRow = (e: CVData["experience"][number]) => (
    <TimelineRow key={e.id} s={s} roles={roles} date={dateRange(e.start, e.end, e.current, labels.present)}>
      <T roles={roles} st={s.entryTitle}>{e.role || "Role"}</T>
      {e.company ? <T roles={roles} st={s.entryOrg}>{e.company}</T> : null}
      <Bullets s={s} roles={roles} text={e.description} />
    </TimelineRow>
  );
  const [first, ...rest] = items;
  return (
    <View style={s.section}>
      <View wrap={false}>
        <SectionTitle s={s} roles={roles}>{labels.experience}</SectionTitle>
        {renderRow(first)}
      </View>
      {rest.map(renderRow)}
    </View>
  );
}

function TimelineEducation({ s, roles, data }: { s: Styles; roles: FontRoles; data: CVData }) {
  const items = data.education.filter((e) => e.school);
  if (items.length === 0) return null;
  const labels = cvLabels(data.language);
  const renderRow = (e: CVData["education"][number]) => {
    const meta = [e.degree, e.field, e.result].filter(Boolean).join(", ");
    return (
      <TimelineRow key={e.id} s={s} roles={roles} date={dateRange(e.start, e.end)}>
        <T roles={roles} st={s.entryTitle}>{e.school}</T>
        {meta ? <T roles={roles} st={s.entryMeta}>{meta}</T> : null}
        <Bullets s={s} roles={roles} text={e.description} />
      </TimelineRow>
    );
  };
  const [first, ...rest] = items;
  return (
    <View style={s.section}>
      <View wrap={false}>
        <SectionTitle s={s} roles={roles}>{labels.education}</SectionTitle>
        {renderRow(first)}
      </View>
      {rest.map(renderRow)}
    </View>
  );
}

function InlineList({ s, roles, title, items }: { s: Styles; roles: FontRoles; title: string; items: string[] }) {
  if (items.length === 0) return null;
  return (
    <View wrap={false}>
      <SectionTitle s={s} roles={roles}>{title}</SectionTitle>
      <T roles={roles} st={s.summary}>{items.join(" · ")}</T>
    </View>
  );
}

function GridList({ s, roles, title, items }: { s: Styles; roles: FontRoles; title: string; items: string[] }) {
  if (items.length === 0) return null;
  return (
    <View style={s.section} wrap={items.length <= 24 ? false : undefined}>
      <SectionTitle s={s} roles={roles}>{title}</SectionTitle>
      <View style={s.gridWrap}>
        {items.map((item, i) => (
          <View key={i} style={s.gridItem}>
            <T roles={roles} st={s.langText}>{item}</T>
          </View>
        ))}
      </View>
    </View>
  );
}

export default function CVDocument({ data }: { data: CVData }) {
  const accent = data.accent;
  const roles = makeFontRoles(cvNeedsBengaliFont(data), data.fontFamily || "sans");
  const s = makeStyles(accent, data.template === "bold");
  const name = data.fullName.trim() || "Your Name";
  const docTitle = `${name}${data.title.trim() ? ` — ${data.title.trim()}` : ""} — CV`;
  const labels = cvLabels(data.language);
  const photo = photoSrc(data.photo);

  // Section order / hidden / custom — same semantics as CVPreview + docx.
  const DEFAULT_ORDER = ["summary", "experience", "education", "projects", "skills", "languages", "references", "bd"];
  const rawOrder = (data.sectionOrder && data.sectionOrder.length ? data.sectionOrder : DEFAULT_ORDER) as string[];
  const order = [...new Set(rawOrder)];
  for (const cs of data.customSections || []) {
    const cid = `custom:${cs.id}`;
    if (!order.includes(cid)) order.push(cid);
  }
  const hidden = new Set<string>((data.hiddenSections || []) as string[]);
  const customById = new Map((data.customSections || []).map((cs) => [cs.id, cs]));
  const isDefaultOrder = order.filter((id) => !id.startsWith("custom:")).join(",") === DEFAULT_ORDER.join(",");

  const customBlock = (id: string): ReactNode => {
    const section = customById.get(id);
    if (!section) return null;
    const entries = (section.entries || []).filter((e) => e.title || e.subtitle || e.date || e.description);
    if (!entries.length && !section.title.trim()) return null;
    const renderEntry = (e: (typeof entries)[number]) => (
      <View key={e.id} style={s.entry} wrap={false}>
        <View style={s.entryHead}>
          <T roles={roles} st={s.entryTitle}>{e.title || "—"}</T>
          {e.date ? <T roles={roles} st={s.entryDate}>{e.date}</T> : null}
        </View>
        {e.subtitle ? <T roles={roles} st={s.entryOrg}>{e.subtitle}</T> : null}
        <Bullets s={s} roles={roles} text={e.description || ""} />
      </View>
    );
    const [first, ...rest] = entries;
    return (
      <View style={s.section} wrap={entries.length <= 3 ? false : undefined}>
        <View wrap={false}>
          <SectionTitle s={s} roles={roles}>{section.title.trim() || "Section"}</SectionTitle>
          {first ? renderEntry(first) : null}
        </View>
        {rest.map(renderEntry)}
      </View>
    );
  };

  type Variant = "flow" | "creative" | "modern-main" | "modern-side" | "compact" | "timeline" | "bold" | "pro";
  const summaryBlock = (variant: Variant): ReactNode => {
    if (!data.summary.trim()) return null;
    if (variant === "pro") {
      return (
        <View style={s.section} wrap={data.summary.trim().length <= 600 ? false : undefined}>
          <SectionTitle s={s} roles={roles} center>{labels.profile}</SectionTitle>
          <T roles={roles} st={s.proSummary}>{data.summary}</T>
        </View>
      );
    }
    if (variant === "compact") {
      return (
        <View style={{ marginTop: 11 }} wrap={data.summary.trim().length <= 600 ? false : undefined}>
          <SectionTitle s={s} roles={roles}>{labels.profile}</SectionTitle>
          <T roles={roles} st={s.summary}>{data.summary}</T>
        </View>
      );
    }
    // modern-main / flow(creative): no top margin when first; orderedSections
    // adds marginTop when it ends up later in the order.
    const plain = variant === "modern-main" || variant === "creative";
    return (
      <View style={plain ? undefined : s.section} wrap={data.summary.trim().length <= 600 ? false : undefined}>
        <SectionTitle s={s} roles={roles}>{labels.profile}</SectionTitle>
        <T roles={roles} st={variant === "flow" ? s.minSummary : s.summary}>{data.summary}</T>
      </View>
    );
  };

  const sectionBlock = (id: string, variant: Variant): ReactNode => {
    if (id.startsWith("custom:")) return variant === "modern-side" ? null : customBlock(id.slice("custom:".length));
    switch (id) {
      case "summary": return variant === "modern-side" ? null : summaryBlock(variant);
      case "experience":
        return variant === "modern-side" ? null
          : variant === "timeline" ? <TimelineExperience s={s} roles={roles} data={data} />
          : <ExperienceBlock s={s} roles={roles} data={data} />;
      case "education":
        return variant === "modern-side" ? null
          : variant === "timeline" ? <TimelineEducation s={s} roles={roles} data={data} />
          : <EducationBlock s={s} roles={roles} data={data} />;
      case "projects": return variant === "modern-side" ? null : <ProjectsBlock s={s} roles={roles} data={data} />;
      case "references": return variant === "modern-side" ? null : <ReferencesBlock s={s} roles={roles} data={data} />;
      case "skills":
        if (variant === "modern-side") return data.skills.length ? <View style={s.sidebarSection}><SkillsBlock s={s} roles={roles} data={data} light /></View> : null;
        if (variant === "modern-main") return null; // skills live in the sidebar
        if (variant === "compact") return data.skills.length ? (
          <Text wrap={false} style={s.compactInline}>
            <T roles={roles} st={s.compactInlineStrong}>{`${labels.skills}: `}</T>
            <T roles={roles} st={s.compactInline}>{data.skills.join(" · ")}</T>
          </Text>
        ) : null;
        if (variant === "timeline") return data.skills.length ? <View style={s.section}><InlineList s={s} roles={roles} title={labels.skills} items={data.skills} /></View> : null;
        if (variant === "bold") return <GridList s={s} roles={roles} title={labels.skills} items={data.skills} />;
        return data.skills.length ? <View style={s.section}><SkillsBlock s={s} roles={roles} data={data} /></View> : null;
      case "languages":
        if (variant === "modern-side") return data.languages.length ? <View style={s.sidebarSection}><LanguagesBlock s={s} roles={roles} data={data} light /></View> : null;
        if (variant === "modern-main") return null;
        if (variant === "compact") return data.languages.length ? (
          <Text wrap={false} style={s.compactInline}>
            <T roles={roles} st={s.compactInlineStrong}>{`${labels.languages}: `}</T>
            <T roles={roles} st={s.compactInline}>{data.languages.join(" · ")}</T>
          </Text>
        ) : null;
        if (variant === "timeline") return data.languages.length ? <View style={s.section}><InlineList s={s} roles={roles} title={labels.languages} items={data.languages} /></View> : null;
        if (variant === "bold") return <GridList s={s} roles={roles} title={labels.languages} items={data.languages} />;
        return data.languages.length ? <View style={s.section}><LanguagesBlock s={s} roles={roles} data={data} /></View> : null;
      default: return null; // "bd" personal details only render on BD templates
    }
  };

  const orderedSections = (variant: Variant): ReactNode[] => {
    const rendered: { id: string; node: ReactNode }[] = [];
    for (const id of order) {
      if (hidden.has(id)) continue;
      const node = sectionBlock(id, variant);
      if (node) rendered.push({ id, node });
    }
    return rendered.map(({ id, node }, i) => {
      if (!isValidElement(node)) return node;
      const el = node as ReactElement<{ style?: unknown }>;
      // Plain (modern) summary has no top margin; add one unless it is first.
      if (id === "summary" && (variant === "modern-main" || variant === "creative") && i > 0) {
        return cloneElement(el, { key: id, style: [el.props.style, { marginTop: 17 }] } as never);
      }
      return cloneElement(el, { key: id } as never);
    });
  };

  // BD templates: hidden always applies; order applies when changed from
  // default, otherwise keep the official BD sequence.
  const bdSeq = isDefaultOrder
    ? ["summary", "bd", "education", "experience", "projects", "skills", "languages", "references", ...order.filter((id) => id.startsWith("custom:"))]
    : order;
  const renderOrdered = (nodes: Record<string, ReactNode>, seq: string[] = bdSeq): ReactNode[] =>
    seq
      .filter((id) => !hidden.has(id))
      .map((id) => ({ id, node: id.startsWith("custom:") ? customBlock(id.slice("custom:".length)) : nodes[id] }))
      .filter((x) => x.node)
      .map(({ id, node }) => (isValidElement(node) ? cloneElement(node as ReactElement, { key: id } as never) : node));

  if (data.template === "modern") {
    const contacts = contactItems(data);
    return (
      <Document title={docTitle} author={name} subject={data.title.trim() || "Curriculum Vitae"} creator="QuickCV.cv" keywords="CV, curriculum vitae, resume">
        <Page size="A4" style={s.modernPage}>
          <View style={s.sidebar} fixed>
            {photo ? <PdfImage src={photo} style={s.photoSidebar} cache /> : null}
            <T roles={roles} st={s.sidebarName}>{name}</T>
            {data.title.trim() ? <T roles={roles} st={s.sidebarTitle}>{data.title}</T> : null}
            {contacts.length > 0 ? (
              <View style={s.sidebarSection}>
                <SectionTitle s={s} roles={roles} light>{labels.contact}</SectionTitle>
                <View style={{ marginTop: 3 }}>
                  {contacts.map((item) =>
                    item.href ? (
                      <Link key={item.kind} src={item.href} style={s.sidebarLink}><T roles={roles} st={s.sidebarLink}>{item.label}</T></Link>
                    ) : (
                      <T key={item.kind} roles={roles} st={s.sidebarContactItem}>{item.label}</T>
                    ),
                  )}
                </View>
              </View>
            ) : null}
            {orderedSections("modern-side")}
          </View>
          <View style={s.mainCol}>{orderedSections("modern-main")}</View>
        </Page>
      </Document>
    );
  }

  if (data.template === "minimal" || data.template === "minimal-serif") {
    const contacts = contactItems(data).map((c) => c.label).join("  ·  ");
    return (
      <Document title={docTitle} author={name} subject={data.title.trim() || "Curriculum Vitae"} creator="QuickCV.cv" keywords="CV, curriculum vitae, resume">
        <Page size="A4" style={s.minPage}>
          <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" }}>
            <View style={{ flex: 1, paddingRight: 16 }}>
              <T roles={roles} st={s.minName}>{name}</T>
              {data.title.trim() ? <T roles={roles} st={s.minTitle}>{data.title}</T> : null}
              {contacts ? <T roles={roles} st={s.minContact}>{contacts}</T> : null}
            </View>
            {photo ? <PdfImage src={photo} style={s.photoCircle} cache /> : null}
          </View>
          {orderedSections("flow")}
        </Page>
      </Document>
    );
  }

  if (data.template === "executive") {
    const contacts = contactItems(data).map((c) => c.label).join("  ·  ");
    return (
      <Document title={docTitle} author={name} subject={data.title.trim() || "Curriculum Vitae"} creator="QuickCV.cv" keywords="CV, curriculum vitae, resume">
        <Page size="A4" style={s.execPage}>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "flex-start",
              borderBottomWidth: 2,
              borderBottomColor: accent,
              paddingBottom: 13,
            }}
          >
            <View style={{ flex: 1, paddingRight: 16 }}>
              <T roles={roles} st={s.execName}>{name}</T>
              {data.title.trim() ? <T roles={roles} st={s.execTitle}>{data.title}</T> : null}
              {contacts ? <T roles={roles} st={s.minContact}>{contacts}</T> : null}
            </View>
            {photo ? <PdfImage src={photo} style={[s.photoCircle, { borderWidth: 1.5, borderColor: accent }]} cache /> : null}
          </View>
          <View style={{ borderBottomWidth: 0.5, borderBottomColor: "#cbd5e1", marginTop: 3 }} />
          {orderedSections("flow")}
        </Page>
      </Document>
    );
  }

  if (data.template === "creative" || data.template === "creative-dark") {
    const contacts = contactItems(data).map((c) => c.label).join("  ·  ");
    return (
      <Document title={docTitle} author={name} subject={data.title.trim() || "Curriculum Vitae"} creator="QuickCV.cv" keywords="CV, curriculum vitae, resume">
        <Page size="A4" style={s.creativePage}>
          <View style={s.creativeBand}>
            {photo ? (
              <PdfImage src={photo} style={[s.photoCircle, { marginRight: 16, borderWidth: 2, borderColor: "#ffffff99" }]} cache />
            ) : null}
            <View style={{ flex: 1 }}>
              <T roles={roles} st={s.creativeName}>{name}</T>
              {data.title.trim() ? <T roles={roles} st={s.creativeTitle}>{data.title}</T> : null}
              {contacts ? <T roles={roles} st={s.creativeContact}>{contacts}</T> : null}
            </View>
          </View>
          <View style={s.creativeBody}>{orderedSections("creative")}</View>
        </Page>
      </Document>
    );
  }

  if (data.template === "compact") {
    const contacts = contactItems(data).map((c) => c.label).join("  ·  ");
    return (
      <Document title={docTitle} author={name} subject={data.title.trim() || "Curriculum Vitae"} creator="QuickCV.cv" keywords="CV, curriculum vitae, resume">
        <Page size="A4" style={s.compactPage}>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "flex-start",
              borderBottomWidth: 0.5,
              borderBottomColor: "#cbd5e1",
              paddingBottom: 9,
            }}
          >
            <View style={{ flex: 1, paddingRight: 12 }}>
              <T roles={roles} st={s.compactName}>{name}</T>
              {data.title.trim() ? <T roles={roles} st={s.compactTitle}>{data.title}</T> : null}
              {contacts ? <T roles={roles} st={s.compactContact}>{contacts}</T> : null}
            </View>
            {photo ? <PdfImage src={photo} style={s.photoSquare} cache /> : null}
          </View>
          {orderedSections("compact")}
        </Page>
      </Document>
    );
  }

  if (data.template === "timeline") {
    const contacts = contactItems(data).map((c) => c.label).join("  ·  ");
    return (
      <Document title={docTitle} author={name} subject={data.title.trim() || "Curriculum Vitae"} creator="QuickCV.cv" keywords="CV, curriculum vitae, resume">
        <Page size="A4" style={s.timelinePage}>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "flex-start",
              borderBottomWidth: 0.75,
              borderBottomColor: RULE,
              paddingBottom: 13,
            }}
          >
            <View style={{ flex: 1, paddingRight: 16 }}>
              <T roles={roles} st={s.timelineName}>{name}</T>
              {data.title.trim() ? <T roles={roles} st={s.timelineTitle}>{data.title}</T> : null}
              {contacts ? <T roles={roles} st={s.minContact}>{contacts}</T> : null}
            </View>
            {photo ? <PdfImage src={photo} style={[s.photoSquare, { width: 60, height: 60, borderRadius: 6 }]} cache /> : null}
          </View>
          {orderedSections("timeline")}
        </Page>
      </Document>
    );
  }

  if (data.template === "bold") {
    const contacts = contactItems(data).map((c) => c.label).join("   |   ");
    return (
      <Document title={docTitle} author={name} subject={data.title.trim() || "Curriculum Vitae"} creator="QuickCV.cv" keywords="CV, curriculum vitae, resume">
        <Page size="A4" style={s.boldPage}>
          <View style={s.boldBar} fixed />
          <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" }}>
            <View style={{ flex: 1, paddingRight: 16 }}>
              <T roles={roles} st={s.boldName}>{name}</T>
              {data.title.trim() ? <T roles={roles} st={s.boldTitle}>{data.title}</T> : null}
              {contacts ? <T roles={roles} st={s.boldContact}>{contacts}</T> : null}
            </View>
            {photo ? <PdfImage src={photo} style={[s.photoSquare, { width: 60, height: 60, borderRadius: 4 }]} cache /> : null}
          </View>
          {orderedSections("bold")}
        </Page>
      </Document>
    );
  }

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
    ] as [string, string][]).filter(([,v]) => Boolean(v && String(v).trim()));
    const eduRows = data.education.filter((e) => e.exam || e.school || e.degree || e.board || e.group || e.year || e.result || e.end);
    const objective = (data.summary || data.careerObjective || "").trim();
    const decl = (data.declaration || (data.language === "bn" ? "আমি এতদ্বারা ঘোষণা করছি যে, উপরে প্রদত্ত সকল তথ্য আমার জ্ঞান ও বিশ্বাসমতে সত্য ও সঠিক।" : "I hereby declare that all the information stated above is true and correct to the best of my knowledge and belief.")).trim();
    const row = { flexDirection:"row" as const };
    const contacts = contactItems(data).map((c) => c.label).join("  ·  ");
    const serifBody = { fontFamily: "Times-Roman", fontSize: 10, lineHeight: 1.5, color: BODY };
    return (
      <Document title={docTitle} author={name} subject={data.title.trim() || "Curriculum Vitae"} creator="QuickCV.cv" keywords="CV, curriculum vitae, resume">
        <Page size="A4" style={{ paddingTop: 28, paddingBottom: 28, paddingLeft: 30, paddingRight: 30, backgroundColor: "#ffffff" }}>
          <View style={{ flexDirection:"row", justifyContent:"space-between", alignItems:"flex-start", borderBottomWidth:2, borderBottomColor: accent, paddingBottom:10 }}>
            <View style={{ width: 72 }} />
            <View style={{ flex:1, alignItems:"center" }}>
              <T roles={roles} st={{ fontFamily:"Times-Bold", fontSize:23, lineHeight:1.2, color: INK, textAlign:"center" }}>{name}</T>
              {data.title.trim() ? <T roles={roles} st={{ fontFamily:"Times-Bold", fontSize:10, letterSpacing:1.4, textTransform:"uppercase", color: accent, marginTop:3, textAlign:"center" }}>{data.title}</T> : null}
              {contacts ? <T roles={roles} st={{ fontSize:9, lineHeight:1.5, color: MUTED, marginTop:6, textAlign:"center" }}>{contacts}</T> : null}
            </View>
            <View style={{ width: 72, alignItems:"flex-end" }}>
              {photo ? <PdfImage src={photo} style={{ width:72, height:84, borderWidth:0.5, borderColor:"#cbd5e1" }} cache /> : null}
            </View>
          </View>

          {renderOrdered({
            summary: objective ? (
            <View style={{ marginTop: 14 }} wrap={objective.length <= 600 ? false : undefined}>
              <SectionTitle s={s} roles={roles}>{labels.careerObjective}</SectionTitle>
              <T roles={roles} st={{ ...serifBody, marginTop:6 }}>{objective}</T>
            </View>
            ) : null,
            bd: personalRows.length > 0 ? (
            <View style={{ marginTop: 14 }} wrap={personalRows.length <= 12 ? false : undefined}>
              <SectionTitle s={s} roles={roles}>{labels.personalDetails}</SectionTitle>
              <View style={{ marginTop:6, borderWidth:0.5, borderColor:"#cbd5e1" }}>
                {personalRows.map(([k,v], idx) => (
                  <View key={k} wrap={false} style={{ ...row, borderTopWidth: idx===0?0:0.5, borderTopColor:"#cbd5e1" }}>
                    <View style={{ width:"34%", paddingHorizontal:4, paddingVertical:3, borderRightWidth:0.5, borderRightColor:"#cbd5e1", backgroundColor:"#f8fafc" }}>
                      <T roles={roles} st={{ fontSize:9, fontFamily:"Helvetica-Bold", color:"#1e293b" }}>{k}</T>
                    </View>
                    <View style={{ flex:1, paddingHorizontal:4, paddingVertical:3 }}>
                      <T roles={roles} st={{ fontSize:9.5, fontFamily:"Times-Roman", color:"#334155" }}>{v}</T>
                    </View>
                  </View>
                ))}
              </View>
            </View>
            ) : null,
            education: eduRows.length > 0 ? (
            <View style={{ marginTop: 14 }}>
            <View wrap={false}>
              <SectionTitle s={s} roles={roles}>{labels.education}</SectionTitle>
              <View wrap={false} style={{ marginTop:6, borderWidth:0.5, borderColor:"#cbd5e1" }}>
                <View wrap={false} style={{ ...row, backgroundColor:"#f8fafc" }}>
                                                    {[labels.exam, labels.board, labels.group, labels.year, labels.result].map((h, i) => (
                                                      <View key={h} style={{ flex: i===1?1.4:i===2?1.2:1, paddingHorizontal:4, paddingVertical:3, borderRightWidth:i===4?0:0.5, borderRightColor:"#cbd5e1" }}>
                                                        <T roles={roles} st={{ fontSize:8.8, fontFamily:"Helvetica-Bold", color:"#1e293b" }}>{h}</T>
                                                      </View>
                                                    ))}
                                                  </View>
                {eduRows.slice(0, 12).map((e) => (
                  <View key={e.id} wrap={false} style={{ ...row, borderTopWidth:0.5, borderTopColor:"#cbd5e1" }}>
                                                          {[
                                                            e.exam || e.degree || "",
                                                            e.board || e.school || "",
                                                            e.group || e.field || "",
                                                            e.year || e.end || e.start || "",
                                                            e.result || "",
                                                          ].map((v, i) => (
                                                            <View key={i} style={{ flex: i===1?1.4:i===2?1.2:1, paddingHorizontal:4, paddingVertical:3, borderRightWidth:i===4?0:0.5, borderRightColor:"#cbd5e1" }}>
                                                              <T roles={roles} st={{ fontSize:9, fontFamily:"Times-Roman", color:"#334155", lineHeight:1.35 }}>{v || " "}</T>
                                                            </View>
                                                          ))}
                                                        </View>
                ))}
              </View>
            </View>
            {chunkArray(eduRows.slice(12), 12).map((chunk, ci) => (
              <View key={ci} wrap={false} style={{ marginTop:6, borderWidth:0.5, borderColor:"#cbd5e1" }}>
                <View wrap={false} style={{ ...row, backgroundColor:"#f8fafc" }}>
                                                    {[labels.exam, labels.board, labels.group, labels.year, labels.result].map((h, i) => (
                                                      <View key={h} style={{ flex: i===1?1.4:i===2?1.2:1, paddingHorizontal:4, paddingVertical:3, borderRightWidth:i===4?0:0.5, borderRightColor:"#cbd5e1" }}>
                                                        <T roles={roles} st={{ fontSize:8.8, fontFamily:"Helvetica-Bold", color:"#1e293b" }}>{h}</T>
                                                      </View>
                                                    ))}
                                                  </View>
                {chunk.map((e) => (
                  <View key={e.id} wrap={false} style={{ ...row, borderTopWidth:0.5, borderTopColor:"#cbd5e1" }}>
                                                          {[
                                                            e.exam || e.degree || "",
                                                            e.board || e.school || "",
                                                            e.group || e.field || "",
                                                            e.year || e.end || e.start || "",
                                                            e.result || "",
                                                          ].map((v, i) => (
                                                            <View key={i} style={{ flex: i===1?1.4:i===2?1.2:1, paddingHorizontal:4, paddingVertical:3, borderRightWidth:i===4?0:0.5, borderRightColor:"#cbd5e1" }}>
                                                              <T roles={roles} st={{ fontSize:9, fontFamily:"Times-Roman", color:"#334155", lineHeight:1.35 }}>{v || " "}</T>
                                                            </View>
                                                          ))}
                                                        </View>
                ))}
              </View>
            ))}
            
            </View>
            ) : null,
            experience: <ExperienceBlock s={s} roles={roles} data={data} />,
            projects: <ProjectsBlock s={s} roles={roles} data={data} />,
            skills: data.skills.length > 0 ? (
            <View style={{ marginTop: 14 }} wrap={data.skills.join(" • ").length <= 600 ? false : undefined}>
              <SectionTitle s={s} roles={roles}>{labels.skills}</SectionTitle>
              <T roles={roles} st={{ ...serifBody, marginTop:6 }}>{data.skills.join(" • ")}</T>
            </View>
            ) : null,
            languages: data.languages.length > 0 ? (
            <View style={{ marginTop: 14 }} wrap={data.languages.join(" • ").length <= 600 ? false : undefined}>
              <SectionTitle s={s} roles={roles}>{labels.languages}</SectionTitle>
              <T roles={roles} st={{ ...serifBody, marginTop:6 }}>{data.languages.join(" • ")}</T>
            </View>
            ) : null,
            references: <ReferencesBlock s={s} roles={roles} data={data} />,
          })}

          <View style={{ marginTop: 16 }} wrap={false}>
            <SectionTitle s={s} roles={roles}>{labels.declaration}</SectionTitle>
            <T roles={roles} st={{ ...serifBody, marginTop:6 }}>{decl}</T>
            <View style={{ marginTop: 28, flexDirection:"row", justifyContent:"space-between", alignItems:"flex-end" }}>
              <View>
                <T roles={roles} st={{ fontSize:9, color: MUTED }}>{labels.signature}</T>
                <View style={{ width:120, borderBottomWidth:0.5, borderBottomColor:"#64748b", marginTop:22 }} />
                <T roles={roles} st={{ fontSize:10, fontFamily:"Times-Bold", color: INK, marginTop:3 }}>{name}</T>
              </View>
              <T roles={roles} st={{ fontSize:9, color: MUTED }}>{data.language === "bn" ? "তারিখ: ____/____/________" : "Date: ____/____/________"}</T>
            </View>
          </View>
        </Page>
      </Document>
    );
  }

  if (data.template === "bd-modern" || data.template === "bank-modern") {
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
    ] as [string, string][]).filter(([,v]) => Boolean(v && String(v).trim()));
    const eduRows = data.education.filter((e) => e.exam || e.school || e.degree || e.board || e.group || e.year || e.result || e.end);
    const refs = (data.references || []).filter((r) => r.name || r.designation || r.organization || r.phone || r.email);
    const objective = (data.summary || data.careerObjective || "").trim();
    const decl = (data.declaration || (data.language === "bn" ? "আমি এতদ্বারা ঘোষণা করছি যে, উপরে প্রদত্ত সকল তথ্য আমার জ্ঞান ও বিশ্বাসমতে সত্য ও সঠিক।" : "I hereby declare that all the information stated above is true and correct to the best of my knowledge and belief.")).trim();
    const row = { flexDirection:"row" as const };
    const contacts = contactItems(data).map((c) => c.label).join("  ·  ");
    return (
      <Document title={docTitle} author={name} subject={data.title.trim() || "Curriculum Vitae"} creator="QuickCV.cv" keywords="CV, curriculum vitae, resume">
        <Page size="A4" style={{ paddingTop: 0, paddingBottom: 20, paddingLeft: 0, paddingRight: 0, backgroundColor: "#ffffff" }}>
          <View style={{ backgroundColor: accent, paddingTop:16, paddingBottom:16, paddingLeft:20, paddingRight:20, flexDirection:"row", alignItems:"center" }}>
            {photo ? <PdfImage src={photo} style={{ width:64, height:64, borderRadius:32, borderWidth:2, borderColor:"#ffffff99" }} cache /> : null}
            <View style={{ flex:1, marginLeft: photo ? 14 : 0 }}>
              <T roles={roles} st={{ fontFamily:"Helvetica-Bold", fontSize:21, lineHeight:1.2, color:"#ffffff" }}>{name}</T>
              {data.title.trim() ? <T roles={roles} st={{ fontFamily:"Helvetica-Bold", fontSize:9.5, letterSpacing:1.2, textTransform:"uppercase", color:"#f1f5f9", marginTop:3 }}>{data.title}</T> : null}
              {contacts ? <T roles={roles} st={{ fontSize:9, lineHeight:1.5, color:"#e2e8f0", marginTop:5 }}>{contacts}</T> : null}
            </View>
          </View>

          <View style={{ flexDirection:"row", paddingLeft:20, paddingRight:20, paddingTop:14 }}>
            <View style={{ flex:1, paddingRight:14 }}>
              {renderOrdered({
                summary: objective ? (
                <View wrap={objective.length <= 600 ? false : undefined}>
                  <SectionTitle s={s} roles={roles}>{labels.careerObjective}</SectionTitle>
                  <T roles={roles} st={{ fontSize:9.5, lineHeight:1.5, color: BODY, marginTop:6 }}>{objective}</T>
                </View>
                ) : null,
                education: eduRows.length > 0 ? (
                <View style={{ marginTop: 14 }}>
                <View wrap={false}>
                  <SectionTitle s={s} roles={roles}>{labels.education}</SectionTitle>
                  <View wrap={false} style={{ marginTop:6, borderWidth:0.5, borderColor:"#cbd5e1" }}>
                    <View wrap={false} style={{ ...row, backgroundColor:"#f8fafc" }}>
                                                                {[labels.exam, labels.board, labels.group, labels.year, labels.result].map((h, i) => (
                                                                  <View key={h} style={{ flex: i===1?1.4:i===2?1.2:1, paddingHorizontal:4, paddingVertical:3, borderRightWidth:i===4?0:0.5, borderRightColor:"#cbd5e1" }}>
                                                                    <T roles={roles} st={{ fontSize:8.5, fontFamily:"Helvetica-Bold", color:"#1e293b" }}>{h}</T>
                                                                  </View>
                                                                ))}
                                                              </View>
                    {eduRows.slice(0, 12).map((e) => (
                      <View key={e.id} wrap={false} style={{ ...row, borderTopWidth:0.5, borderTopColor:"#cbd5e1" }}>
                                                                      {[
                                                                        e.exam || e.degree || "",
                                                                        e.board || e.school || "",
                                                                        e.group || e.field || "",
                                                                        e.year || e.end || e.start || "",
                                                                        e.result || "",
                                                                      ].map((v, i) => (
                                                                        <View key={i} style={{ flex: i===1?1.4:i===2?1.2:1, paddingHorizontal:4, paddingVertical:3, borderRightWidth:i===4?0:0.5, borderRightColor:"#cbd5e1" }}>
                                                                          <T roles={roles} st={{ fontSize:8.5, color:"#334155", lineHeight:1.35 }}>{v || " "}</T>
                                                                        </View>
                                                                      ))}
                                                                    </View>
                    ))}
                  </View>
                </View>
                {chunkArray(eduRows.slice(12), 12).map((chunk, ci) => (
                  <View key={ci} wrap={false} style={{ marginTop:6, borderWidth:0.5, borderColor:"#cbd5e1" }}>
                    <View wrap={false} style={{ ...row, backgroundColor:"#f8fafc" }}>
                                                                {[labels.exam, labels.board, labels.group, labels.year, labels.result].map((h, i) => (
                                                                  <View key={h} style={{ flex: i===1?1.4:i===2?1.2:1, paddingHorizontal:4, paddingVertical:3, borderRightWidth:i===4?0:0.5, borderRightColor:"#cbd5e1" }}>
                                                                    <T roles={roles} st={{ fontSize:8.5, fontFamily:"Helvetica-Bold", color:"#1e293b" }}>{h}</T>
                                                                  </View>
                                                                ))}
                                                              </View>
                    {chunk.map((e) => (
                      <View key={e.id} wrap={false} style={{ ...row, borderTopWidth:0.5, borderTopColor:"#cbd5e1" }}>
                                                                      {[
                                                                        e.exam || e.degree || "",
                                                                        e.board || e.school || "",
                                                                        e.group || e.field || "",
                                                                        e.year || e.end || e.start || "",
                                                                        e.result || "",
                                                                      ].map((v, i) => (
                                                                        <View key={i} style={{ flex: i===1?1.4:i===2?1.2:1, paddingHorizontal:4, paddingVertical:3, borderRightWidth:i===4?0:0.5, borderRightColor:"#cbd5e1" }}>
                                                                          <T roles={roles} st={{ fontSize:8.5, color:"#334155", lineHeight:1.35 }}>{v || " "}</T>
                                                                        </View>
                                                                      ))}
                                                                    </View>
                    ))}
                  </View>
                ))}
                
                </View>
                ) : null,
                experience: <ExperienceBlock s={s} roles={roles} data={data} />,
                projects: <ProjectsBlock s={s} roles={roles} data={data} />,
              }, bdSeq.filter((id) => ["summary", "education", "experience", "projects"].includes(id) || id.startsWith("custom:")))}
            </View>

            <View style={{ width: 152 }}>
              {renderOrdered({
                bd: personalRows.length > 0 ? (
                <View wrap={personalRows.length <= 12 ? false : undefined}>
                  <SectionTitle s={s} roles={roles}>{labels.personalDetails}</SectionTitle>
                  <View style={{ marginTop:6 }}>
                    {personalRows.map(([k,v]) => (
                      <View key={k} style={{ borderBottomWidth:0.5, borderBottomColor:"#e2e8f0", paddingBottom:4, marginBottom:5 }}>
                        <T roles={roles} st={{ fontSize:8, fontFamily:"Helvetica-Bold", color: MUTED }}>{k}</T>
                        <T roles={roles} st={{ fontSize:9, color:"#334155", marginTop:1, lineHeight:1.35 }}>{v}</T>
                      </View>
                    ))}
                  </View>
                </View>
                ) : null,
                skills: (
                  <View style={{ marginTop: 6 }}>
                    <SkillsBlock s={s} roles={roles} data={data} />
                  </View>
                ),
                languages: (
                  <View style={{ marginTop: 10 }}>
                    <LanguagesBlock s={s} roles={roles} data={data} />
                  </View>
                ),
                references: refs.length > 0 ? (
                <View style={{ marginTop: 10 }}>
                  <SectionTitle s={s} roles={roles}>{labels.references}</SectionTitle>
                  <View style={{ marginTop:5 }}>
                    {refs.map((r) => (
                      <View key={r.id} wrap={false} style={{ marginBottom:7 }}>
                        {r.name ? <T roles={roles} st={s.entryTitle}>{r.name}</T> : null}
                        {r.designation ? <T roles={roles} st={s.entryMeta}>{r.designation}</T> : null}
                        {r.organization ? <T roles={roles} st={s.entryMeta}>{r.organization}</T> : null}
                        {r.phone ? <T roles={roles} st={s.entryMeta}>{r.phone}</T> : null}
                        {r.email ? <T roles={roles} st={s.entryMeta}>{r.email}</T> : null}
                      </View>
                    ))}
                  </View>
                </View>
                ) : null,
              }, bdSeq.filter((id) => ["bd", "skills", "languages", "references"].includes(id)))}
            </View>
          </View>

          <View style={{ marginTop: 16, paddingLeft:20, paddingRight:20 }} wrap={false}>
            <SectionTitle s={s} roles={roles}>{labels.declaration}</SectionTitle>
            <T roles={roles} st={{ fontSize:9.5, lineHeight:1.5, color: BODY, marginTop:6 }}>{decl}</T>
            <View style={{ marginTop: 28, flexDirection:"row", justifyContent:"space-between", alignItems:"flex-end" }}>
              <View>
                <T roles={roles} st={{ fontSize:9, color: MUTED }}>{labels.signature}</T>
                <View style={{ width:120, borderBottomWidth:0.5, borderBottomColor:"#64748b", marginTop:22 }} />
                <T roles={roles} st={{ fontSize:9.5, fontFamily:"Helvetica-Bold", color: INK, marginTop:3 }}>{name}</T>
              </View>
              <T roles={roles} st={{ fontSize:9, color: MUTED }}>{data.language === "bn" ? "তারিখ: ____/____/________" : "Date: ____/____/________"}</T>
            </View>
          </View>
        </Page>
      </Document>
    );
  }

  if (data.template === "asia-biodata") {
    const bd = data.bd || { fatherName:"",motherName:"",dateOfBirth:"",nationality:"",religion:"",maritalStatus:"",presentAddress:"",permanentAddress:"",nid:"",bloodGroup:"" };
    const isBn = data.language === "bn";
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
    ] as [string, string][]).filter(([,v]) => Boolean(v && String(v).trim()));
    const eduRows = data.education.filter((e) => e.exam || e.school || e.degree || e.board || e.group || e.year || e.result || e.end);
    const expItems = data.experience.filter((e) => e.role || e.company);
    const objective = (data.summary || data.careerObjective || "").trim();
    const decl = (data.declaration || (isBn ? "আমি এতদ্বারা ঘোষণা করছি যে, উপরে প্রদত্ত সকল তথ্য আমার জ্ঞান ও বিশ্বাসমতে সত্য ও সঠিক।" : "I hereby declare that all the information stated above is true and correct to the best of my knowledge and belief.")).trim();
    const row = { flexDirection:"row" as const };
    return (
      <Document title={docTitle} author={name} subject={data.title.trim() || "Curriculum Vitae"} creator="QuickCV.cv" keywords="CV, curriculum vitae, resume">
        <Page size="A4" style={{ paddingTop: 28, paddingBottom: 28, paddingLeft: 30, paddingRight: 30, backgroundColor: "#ffffff" }}>
          <View style={{ flexDirection:"row", justifyContent:"space-between", alignItems:"flex-start" }}>
            <View style={{ flex:1, borderWidth:1.5, borderColor: accent, paddingTop:8, paddingBottom:8, paddingLeft:10, paddingRight:10, alignItems:"center", marginRight: 12 }}>
              <T roles={roles} st={{ fontFamily:"Helvetica-Bold", fontSize:22, lineHeight:1.2, color: INK, textAlign:"center" }}>{name}</T>
              {data.title.trim() ? <T roles={roles} st={{ fontFamily:"Helvetica-Bold", fontSize:10, letterSpacing:1.4, textTransform:"uppercase", color: accent, marginTop:3, textAlign:"center" }}>{data.title}</T> : null}
            </View>
            {photo ? <PdfImage src={photo} style={{ width:72, height:72, borderWidth:0.5, borderColor:"#cbd5e1" }} cache /> : null}
          </View>

          {renderOrdered({
            summary: objective ? (
            <View style={{ marginTop: 14 }} wrap={objective.length <= 600 ? false : undefined}>
              <SectionTitle s={s} roles={roles}>{labels.careerObjective}</SectionTitle>
              <T roles={roles} st={{ fontSize:9.5, lineHeight:1.5, color: BODY, marginTop:6 }}>{objective}</T>
            </View>
            ) : null,
            bd: personalRows.length > 0 ? (
            <View style={{ marginTop: 14 }} wrap={personalRows.length <= 12 ? false : undefined}>
              <SectionTitle s={s} roles={roles}>{labels.personalDetails}</SectionTitle>
              <View style={{ marginTop:6, borderWidth:0.5, borderColor:"#cbd5e1" }}>
                {personalRows.map(([k,v], idx) => (
                  <View key={k} wrap={false} style={{ ...row, borderTopWidth: idx===0?0:0.5, borderTopColor:"#cbd5e1" }}>
                    <View style={{ width:"34%", paddingHorizontal:4, paddingVertical:3, borderRightWidth:0.5, borderRightColor:"#cbd5e1", backgroundColor:"#f8fafc" }}>
                      <T roles={roles} st={{ fontSize:9, fontFamily:"Helvetica-Bold", color:"#1e293b" }}>{k}</T>
                    </View>
                    <View style={{ flex:1, paddingHorizontal:4, paddingVertical:3 }}>
                      <T roles={roles} st={{ fontSize:9, color:"#334155" }}>{v}</T>
                    </View>
                  </View>
                ))}
              </View>
            </View>
            ) : null,
            education: eduRows.length > 0 ? (
            <View style={{ marginTop: 14 }}>
            <View wrap={false}>
              <SectionTitle s={s} roles={roles}>{labels.education}</SectionTitle>
              <View wrap={false} style={{ marginTop:6, borderWidth:0.5, borderColor:"#cbd5e1" }}>
                <View wrap={false} style={{ ...row, backgroundColor:"#f8fafc" }}>
                                                    {[labels.exam, labels.board, labels.group, labels.year, labels.result].map((h, i) => (
                                                      <View key={h} style={{ flex: i===1?1.4:i===2?1.2:1, paddingHorizontal:4, paddingVertical:3, borderRightWidth:i===4?0:0.5, borderRightColor:"#cbd5e1" }}>
                                                        <T roles={roles} st={{ fontSize:8.8, fontFamily:"Helvetica-Bold", color:"#1e293b" }}>{h}</T>
                                                      </View>
                                                    ))}
                                                  </View>
                {eduRows.slice(0, 12).map((e) => (
                  <View key={e.id} wrap={false} style={{ ...row, borderTopWidth:0.5, borderTopColor:"#cbd5e1" }}>
                                                          {[
                                                            e.exam || e.degree || "",
                                                            e.board || e.school || "",
                                                            e.group || e.field || "",
                                                            e.year || e.end || e.start || "",
                                                            e.result || "",
                                                          ].map((v, i) => (
                                                            <View key={i} style={{ flex: i===1?1.4:i===2?1.2:1, paddingHorizontal:4, paddingVertical:3, borderRightWidth:i===4?0:0.5, borderRightColor:"#cbd5e1" }}>
                                                              <T roles={roles} st={{ fontSize:8.8, color:"#334155", lineHeight:1.35 }}>{v || " "}</T>
                                                            </View>
                                                          ))}
                                                        </View>
                ))}
              </View>
            </View>
            {chunkArray(eduRows.slice(12), 12).map((chunk, ci) => (
              <View key={ci} wrap={false} style={{ marginTop:6, borderWidth:0.5, borderColor:"#cbd5e1" }}>
                <View wrap={false} style={{ ...row, backgroundColor:"#f8fafc" }}>
                                                    {[labels.exam, labels.board, labels.group, labels.year, labels.result].map((h, i) => (
                                                      <View key={h} style={{ flex: i===1?1.4:i===2?1.2:1, paddingHorizontal:4, paddingVertical:3, borderRightWidth:i===4?0:0.5, borderRightColor:"#cbd5e1" }}>
                                                        <T roles={roles} st={{ fontSize:8.8, fontFamily:"Helvetica-Bold", color:"#1e293b" }}>{h}</T>
                                                      </View>
                                                    ))}
                                                  </View>
                {chunk.map((e) => (
                  <View key={e.id} wrap={false} style={{ ...row, borderTopWidth:0.5, borderTopColor:"#cbd5e1" }}>
                                                          {[
                                                            e.exam || e.degree || "",
                                                            e.board || e.school || "",
                                                            e.group || e.field || "",
                                                            e.year || e.end || e.start || "",
                                                            e.result || "",
                                                          ].map((v, i) => (
                                                            <View key={i} style={{ flex: i===1?1.4:i===2?1.2:1, paddingHorizontal:4, paddingVertical:3, borderRightWidth:i===4?0:0.5, borderRightColor:"#cbd5e1" }}>
                                                              <T roles={roles} st={{ fontSize:8.8, color:"#334155", lineHeight:1.35 }}>{v || " "}</T>
                                                            </View>
                                                          ))}
                                                        </View>
                ))}
              </View>
            ))}
            
            </View>
            ) : null,
            experience: expItems.length > 0 ? (
            <View style={{ marginTop: 14 }}>
            <View wrap={false}>
              <SectionTitle s={s} roles={roles}>{labels.experience}</SectionTitle>
              <View wrap={false} style={{ marginTop:6, borderWidth:0.5, borderColor:"#cbd5e1" }}>
                <View wrap={false} style={{ ...row, backgroundColor:"#f8fafc" }}>
                                                    {[isBn ? "পদ" : "Role", labels.organization, isBn ? "মেয়াদ" : "Period", isBn ? "বিবরণ" : "Details"].map((h, i) => (
                                                      <View key={h} style={{ flex: [1,1.2,0.8,1.7][i], paddingHorizontal:4, paddingVertical:3, borderRightWidth:i===3?0:0.5, borderRightColor:"#cbd5e1" }}>
                                                        <T roles={roles} st={{ fontSize:8.8, fontFamily:"Helvetica-Bold", color:"#1e293b" }}>{h}</T>
                                                      </View>
                                                    ))}
                                                  </View>
                {expItems.slice(0, 8).map((e) => (
                  <View key={e.id} wrap={false} style={{ ...row, borderTopWidth:0.5, borderTopColor:"#cbd5e1" }}>
                                                          {[
                                                            e.role || "",
                                                            e.company || "",
                                                            dateRange(e.start, e.end, e.current, labels.present),
                                                            e.description.split("\n").map((l) => l.trim()).filter(Boolean).join(" • "),
                                                          ].map((v, i) => (
                                                            <View key={i} style={{ flex: [1,1.2,0.8,1.7][i], paddingHorizontal:4, paddingVertical:3, borderRightWidth:i===3?0:0.5, borderRightColor:"#cbd5e1" }}>
                                                              <T roles={roles} st={{ fontSize:8.8, color:"#334155", lineHeight:1.35 }}>{v || " "}</T>
                                                            </View>
                                                          ))}
                                                        </View>
                ))}
              </View>
            </View>
            {chunkArray(expItems.slice(8), 8).map((chunk, ci) => (
              <View key={ci} wrap={false} style={{ marginTop:6, borderWidth:0.5, borderColor:"#cbd5e1" }}>
                <View wrap={false} style={{ ...row, backgroundColor:"#f8fafc" }}>
                                                    {[isBn ? "পদ" : "Role", labels.organization, isBn ? "মেয়াদ" : "Period", isBn ? "বিবরণ" : "Details"].map((h, i) => (
                                                      <View key={h} style={{ flex: [1,1.2,0.8,1.7][i], paddingHorizontal:4, paddingVertical:3, borderRightWidth:i===3?0:0.5, borderRightColor:"#cbd5e1" }}>
                                                        <T roles={roles} st={{ fontSize:8.8, fontFamily:"Helvetica-Bold", color:"#1e293b" }}>{h}</T>
                                                      </View>
                                                    ))}
                                                  </View>
                {chunk.map((e) => (
                  <View key={e.id} wrap={false} style={{ ...row, borderTopWidth:0.5, borderTopColor:"#cbd5e1" }}>
                                                          {[
                                                            e.role || "",
                                                            e.company || "",
                                                            dateRange(e.start, e.end, e.current, labels.present),
                                                            e.description.split("\n").map((l) => l.trim()).filter(Boolean).join(" • "),
                                                          ].map((v, i) => (
                                                            <View key={i} style={{ flex: [1,1.2,0.8,1.7][i], paddingHorizontal:4, paddingVertical:3, borderRightWidth:i===3?0:0.5, borderRightColor:"#cbd5e1" }}>
                                                              <T roles={roles} st={{ fontSize:8.8, color:"#334155", lineHeight:1.35 }}>{v || " "}</T>
                                                            </View>
                                                          ))}
                                                        </View>
                ))}
              </View>
            ))}
            
            </View>
            ) : null,
            projects: <ProjectsBlock s={s} roles={roles} data={data} />,
            skills: data.skills.length > 0 ? (
            <View style={{ marginTop: 14 }} wrap={data.skills.join(" • ").length <= 600 ? false : undefined}>
              <SectionTitle s={s} roles={roles}>{labels.skills}</SectionTitle>
              <T roles={roles} st={{ fontSize:9.5, lineHeight:1.5, color: BODY, marginTop:6 }}>{data.skills.join(" • ")}</T>
            </View>
            ) : null,
            languages: data.languages.length > 0 ? (
            <View style={{ marginTop: 14 }} wrap={data.languages.join(" • ").length <= 600 ? false : undefined}>
              <SectionTitle s={s} roles={roles}>{labels.languages}</SectionTitle>
              <T roles={roles} st={{ fontSize:9.5, lineHeight:1.5, color: BODY, marginTop:6 }}>{data.languages.join(" • ")}</T>
            </View>
            ) : null,
            references: <ReferencesBlock s={s} roles={roles} data={data} />,
          })}

          <View style={{ marginTop: 16 }} wrap={false}>
            <SectionTitle s={s} roles={roles}>{labels.declaration}</SectionTitle>
            <T roles={roles} st={{ fontSize:9.5, lineHeight:1.5, color: BODY, marginTop:6 }}>{decl}</T>
            <View style={{ marginTop: 28, flexDirection:"row", justifyContent:"space-between", alignItems:"flex-end" }}>
              <View>
                <T roles={roles} st={{ fontSize:9, color: MUTED }}>{labels.signature}</T>
                <View style={{ width:120, borderBottomWidth:0.5, borderBottomColor:"#64748b", marginTop:22 }} />
                <T roles={roles} st={{ fontSize:9.5, fontFamily:"Helvetica-Bold", color: INK, marginTop:3 }}>{name}</T>
              </View>
              <T roles={roles} st={{ fontSize:9, color: MUTED }}>{isBn ? "তারিখ: ____/____/________" : "Date: ____/____/________"}</T>
            </View>
          </View>
        </Page>
      </Document>
    );
  }

  if (data.template === "bd-govt" || data.template === "bd-govt-2") {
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
    ] as [string, string][]).filter(([,v]) => Boolean(v && String(v).trim()));
    const eduRows = data.education.filter((e) => e.exam || e.school || e.degree || e.board || e.group || e.year || e.result || e.end);
    const refs = (data.references || []).filter((r) => r.name || r.designation || r.organization || r.phone || r.email);
    const objective = (data.summary || data.careerObjective || "").trim();
    const decl = (data.declaration || (data.language === "bn" ? "আমি এতদ্বারা ঘোষণা করছি যে, উপরে প্রদত্ত সকল তথ্য আমার জ্ঞান ও বিশ্বাসমতে সত্য ও সঠিক।" : "I hereby declare that all the information stated above is true and correct to the best of my knowledge and belief.")).trim();
    const row = { flexDirection:"row" as const };
    const contacts = contactItems(data).map((c) => c.label).join("  ·  ");
    // Hidden always applies; order applies when the user changed it from the
    // default — otherwise keep the official BD sequence (objective, personal
    // details, education table, ...) so the format is not broken.
    const bdSectionNodes: Record<string, ReactNode> = {
      summary: (objective ? (
            <View style={{ marginTop: 14 }} wrap={objective.length <= 600 ? false : undefined}>
              <SectionTitle s={s} roles={roles}>{labels.careerObjective}</SectionTitle>
              <T roles={roles} st={{ fontSize:9.5, lineHeight:1.5, color: BODY, marginTop:6 }}>{objective}</T>
            </View>
          ) : null),
      bd: (personalRows.length > 0 ? (
            <View style={{ marginTop: 14 }} wrap={personalRows.length <= 12 ? false : undefined}>
              <SectionTitle s={s} roles={roles}>{labels.personalDetails}</SectionTitle>
              <View style={{ marginTop:6, borderWidth:0.5, borderColor:"#cbd5e1" }}>
                {personalRows.map(([k,v], idx) => (
                  <View key={k} wrap={false} style={{ ...row, borderTopWidth: idx===0?0:0.5, borderTopColor:"#cbd5e1" }}>
                    <View style={{ width:"34%", paddingHorizontal:4, paddingVertical:3, borderRightWidth:0.5, borderRightColor:"#cbd5e1", backgroundColor:"#f8fafc" }}>
                      <T roles={roles} st={{ fontSize:9, fontFamily:"Helvetica-Bold", color:"#1e293b" }}>{k}</T>
                    </View>
                    <View style={{ flex:1, paddingHorizontal:4, paddingVertical:3 }}>
                      <T roles={roles} st={{ fontSize:9, color:"#334155" }}>{v}</T>
                    </View>
                  </View>
                ))}
              </View>
            </View>
          ) : null),
      education: (eduRows.length > 0 ? (
            <View style={{ marginTop: 14 }}>
            <View wrap={false}>
              <SectionTitle s={s} roles={roles}>{labels.education}</SectionTitle>
              <View wrap={false} style={{ marginTop:6, borderWidth:0.5, borderColor:"#cbd5e1" }}>
                <View wrap={false} style={{ ...row, backgroundColor:"#f8fafc" }}>
                                                    {[labels.exam, labels.board, labels.group, labels.year, labels.result].map((h, i) => (
                                                      <View key={h} style={{ flex: i===1?1.4:i===2?1.2:1, paddingHorizontal:4, paddingVertical:3, borderRightWidth:i===4?0:0.5, borderRightColor:"#cbd5e1" }}>
                                                        <T roles={roles} st={{ fontSize:8.8, fontFamily:"Helvetica-Bold", color:"#1e293b" }}>{h}</T>
                                                      </View>
                                                    ))}
                                                  </View>
                {eduRows.slice(0, 12).map((e) => (
                  <View key={e.id} wrap={false} style={{ ...row, borderTopWidth:0.5, borderTopColor:"#cbd5e1" }}>
                                                          {[
                                                            e.exam || e.degree || "",
                                                            e.board || e.school || "",
                                                            e.group || e.field || "",
                                                            e.year || e.end || e.start || "",
                                                            e.result || "",
                                                          ].map((v, i) => (
                                                            <View key={i} style={{ flex: i===1?1.4:i===2?1.2:1, paddingHorizontal:4, paddingVertical:3, borderRightWidth:i===4?0:0.5, borderRightColor:"#cbd5e1" }}>
                                                              <T roles={roles} st={{ fontSize:8.8, color:"#334155", lineHeight:1.35 }}>{v || " "}</T>
                                                            </View>
                                                          ))}
                                                        </View>
                ))}
              </View>
            </View>
            {chunkArray(eduRows.slice(12), 12).map((chunk, ci) => (
              <View key={ci} wrap={false} style={{ marginTop:6, borderWidth:0.5, borderColor:"#cbd5e1" }}>
                <View wrap={false} style={{ ...row, backgroundColor:"#f8fafc" }}>
                                                    {[labels.exam, labels.board, labels.group, labels.year, labels.result].map((h, i) => (
                                                      <View key={h} style={{ flex: i===1?1.4:i===2?1.2:1, paddingHorizontal:4, paddingVertical:3, borderRightWidth:i===4?0:0.5, borderRightColor:"#cbd5e1" }}>
                                                        <T roles={roles} st={{ fontSize:8.8, fontFamily:"Helvetica-Bold", color:"#1e293b" }}>{h}</T>
                                                      </View>
                                                    ))}
                                                  </View>
                {chunk.map((e) => (
                  <View key={e.id} wrap={false} style={{ ...row, borderTopWidth:0.5, borderTopColor:"#cbd5e1" }}>
                                                          {[
                                                            e.exam || e.degree || "",
                                                            e.board || e.school || "",
                                                            e.group || e.field || "",
                                                            e.year || e.end || e.start || "",
                                                            e.result || "",
                                                          ].map((v, i) => (
                                                            <View key={i} style={{ flex: i===1?1.4:i===2?1.2:1, paddingHorizontal:4, paddingVertical:3, borderRightWidth:i===4?0:0.5, borderRightColor:"#cbd5e1" }}>
                                                              <T roles={roles} st={{ fontSize:8.8, color:"#334155", lineHeight:1.35 }}>{v || " "}</T>
                                                            </View>
                                                          ))}
                                                        </View>
                ))}
              </View>
            ))}
            
            </View>
          ) : null),
      experience: (<ExperienceBlock s={s} roles={roles} data={data} />),
      projects: (<ProjectsBlock s={s} roles={roles} data={data} />),
      skills: (data.skills.length > 0 ? (
            <View style={{ marginTop: 14 }} wrap={data.skills.join(" • ").length <= 600 ? false : undefined}>
              <SectionTitle s={s} roles={roles}>{labels.skills}</SectionTitle>
              <T roles={roles} st={{ fontSize:9.5, lineHeight:1.5, color: BODY, marginTop:6 }}>{data.skills.join(" • ")}</T>
            </View>
          ) : null),
      languages: (data.languages.length > 0 ? (
            <View style={{ marginTop: 14 }} wrap={data.languages.join(" • ").length <= 600 ? false : undefined}>
              <SectionTitle s={s} roles={roles}>{labels.languages}</SectionTitle>
              <T roles={roles} st={{ fontSize:9.5, lineHeight:1.5, color: BODY, marginTop:6 }}>{data.languages.join(" • ")}</T>
            </View>
          ) : null),
      references: (refs.length > 0 ? (
            <View style={{ marginTop: 14 }}>
              <SectionTitle s={s} roles={roles}>{labels.references}</SectionTitle>
              <View style={{ flexDirection:"row", flexWrap:"wrap", marginTop:6 }}>
                {refs.map((r, i) => (
                  <View key={r.id} wrap={false} style={{ width:"50%", paddingRight: i%2===0 ? 12 : 0, marginBottom:8 }}>
                    {r.name ? <T roles={roles} st={{ fontSize:9.5, fontFamily:"Helvetica-Bold", color: INK }}>{r.name}</T> : null}
                    {r.designation ? <T roles={roles} st={{ fontSize:9, color: BODY, marginTop:1 }}>{r.designation}</T> : null}
                    {r.organization ? <T roles={roles} st={{ fontSize:9, color: BODY, marginTop:1 }}>{r.organization}</T> : null}
                    {r.phone ? <T roles={roles} st={{ fontSize:9, color: BODY, marginTop:1 }}>{r.phone}</T> : null}
                    {r.email ? <T roles={roles} st={{ fontSize:9, color: BODY, marginTop:1 }}>{r.email}</T> : null}
                  </View>
                ))}
              </View>
            </View>
          ) : null),
    };
    const bdOrder = isDefaultOrder
      ? ["summary", "bd", "education", "experience", "projects", "skills", "languages", "references", ...order.filter((id) => id.startsWith("custom:"))]
      : order;
    const bdRendered = bdOrder
      .filter((id) => !hidden.has(id))
      .map((id) => ({ id, node: id.startsWith("custom:") ? customBlock(id.slice("custom:".length)) : bdSectionNodes[id] }))
      .filter((x) => x.node);
    return (
      <Document title={docTitle} author={name} subject={data.title.trim() || "Curriculum Vitae"} creator="QuickCV.cv" keywords="CV, curriculum vitae, resume">
        <Page size="A4" style={{ paddingTop: 28, paddingBottom: 28, paddingLeft: 30, paddingRight: 30, backgroundColor: "#ffffff" }}>
          <View style={{ flexDirection:"row", justifyContent:"space-between", alignItems:"flex-start", borderBottomWidth:2, borderBottomColor: accent, paddingBottom:10 }}>
            <View style={{ flex:1, paddingRight: 12 }}>
              <T roles={roles} st={{ fontFamily:"Helvetica-Bold", fontSize:22, lineHeight:1.2, color: INK }}>{name}</T>
              {data.title.trim() ? <T roles={roles} st={{ fontFamily:"Helvetica-Bold", fontSize:10, letterSpacing:1.4, textTransform:"uppercase", color: accent, marginTop:3 }}>{data.title}</T> : null}
              {contacts ? <T roles={roles} st={{ fontSize:9, lineHeight:1.5, color: MUTED, marginTop:6 }}>{contacts}</T> : null}
            </View>
            {photo ? <PdfImage src={photo} style={{ width:72, height:72, borderRadius:4, borderWidth:0.5, borderColor:"#cbd5e1" }} cache /> : null}
          </View>

          {bdRendered.map(({ id, node }) =>
            isValidElement(node) ? cloneElement(node as ReactElement, { key: id } as never) : node,
          )}

          <View style={{ marginTop: 16 }} wrap={false}>
            <SectionTitle s={s} roles={roles}>{labels.declaration}</SectionTitle>
            <T roles={roles} st={{ fontSize:9.5, lineHeight:1.5, color: BODY, marginTop:6 }}>{decl}</T>
            <View style={{ marginTop: 28, flexDirection:"row", justifyContent:"space-between", alignItems:"flex-end" }}>
              <View>
                <T roles={roles} st={{ fontSize:9, color: MUTED }}>{labels.signature}</T>
                <View style={{ width:120, borderBottomWidth:0.5, borderBottomColor:"#64748b", marginTop:22 }} />
                <T roles={roles} st={{ fontSize:9.5, fontFamily:"Helvetica-Bold", color: INK, marginTop:3 }}>{name}</T>
              </View>
              <T roles={roles} st={{ fontSize:9, color: MUTED }}>{data.language === "bn" ? "তারিখ: ____/____/________" : "Date: ____/____/________"}</T>
            </View>
          </View>
        </Page>
      </Document>
    );
  }

  return (
    <Document title={docTitle} author={name} subject={data.title.trim() || "Curriculum Vitae"} creator="QuickCV.cv" keywords="CV, curriculum vitae, resume">
      <Page size="A4" style={s.proPage}>
        <View style={s.proHeader}>
          {photo ? <PdfImage src={photo} style={[s.photoCircle, { marginBottom: 8 }]} cache /> : null}
          <T roles={roles} st={s.proName}>{name}</T>
          {data.title.trim() ? <T roles={roles} st={s.proTitle}>{data.title}</T> : null}
          <ContactLine s={s} roles={roles} data={data} />
        </View>
        {orderedSections("pro")}
      </Page>
    </Document>
  );
}
