import { Document, Image as PdfImage, Link, Page, StyleSheet, Text, View } from "@react-pdf/renderer";
import type { CVData } from "@/lib/cv";
import { cvLabels } from "@/lib/i18n";
import { pdfFontFamily, pdfFontFamilyBold } from "@/lib/pdf/fonts";

const INK = "#0f172a";
const BODY = "#475569";
const MUTED = "#64748b";
const FAINT = "#94a3b8";
const CHIP_BG = "#f1f5f9";
const CHIP_TX = "#334155";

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

function makeStyles(accent: string, fontFamily: string, fontFamilyBold: string) {
  return StyleSheet.create({
    // Generic blocks
    section: { marginTop: 17 },
    sectionTitle: {
      fontFamily: fontFamilyBold,
      fontSize: 9.5,
      letterSpacing: 1.7,
      textTransform: "uppercase",
      color: accent,
    },
    sectionRule: { width: 23, height: 2, backgroundColor: accent, marginTop: 4 },
    entry: { marginTop: 10 },
    entryHead: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" },
    entryTitle: { fontFamily: fontFamilyBold, fontSize: 11, color: INK, lineHeight: 1.25 },
    entryDate: { fontSize: 9, color: MUTED, marginLeft: 12 },
    entryOrg: { fontFamily: fontFamilyBold, fontSize: 9.5, color: accent, marginTop: 1 },
    entryMeta: { fontSize: 9.5, color: BODY, marginTop: 1, lineHeight: 1.4 },
    projectLink: { fontSize: 9, color: accent, marginLeft: 8, textDecoration: "none" },
    bullets: { marginTop: 4 },
    bulletRow: { flexDirection: "row", alignItems: "flex-start", marginTop: 2 },
    bulletDot: { width: 11, fontSize: 9.5, lineHeight: 1.45, color: BODY },
    bulletText: { flex: 1, fontFamily: fontFamily, fontSize: 9.5, lineHeight: 1.45, color: BODY },
    bulletDotLight: { width: 11, fontSize: 9.5, lineHeight: 1.45, color: "#f1f5f9" },
    bulletTextLight: { flex: 1, fontFamily: fontFamily, fontSize: 9.5, lineHeight: 1.45, color: "#f1f5f9" },
    summary: { fontFamily: fontFamily, fontSize: 10, lineHeight: 1.5, color: BODY, marginTop: 7 },
    // Skills / languages
    chipRow: { flexDirection: "row", flexWrap: "wrap", marginTop: 7 },
    chip: {
      backgroundColor: CHIP_BG,
      borderWidth: 0.5,
      borderColor: `${accent}40`,
      borderRadius: 8,
      paddingHorizontal: 8,
      paddingVertical: 3,
      marginRight: 5,
      marginBottom: 5,
    },
    chipText: { fontFamily: fontFamily, fontSize: 9, color: CHIP_TX },
    chipLight: {
      borderWidth: 0.5,
      borderColor: "#ffffff80",
      borderRadius: 8,
      paddingHorizontal: 8,
      paddingVertical: 3,
      marginRight: 5,
      marginBottom: 5,
    },
    chipTextLight: { fontFamily: fontFamily, fontSize: 9, color: "#ffffff" },
    langItem: { flexDirection: "row", marginTop: 3 },
    langText: { fontFamily: fontFamily, fontSize: 9.5, lineHeight: 1.45, color: BODY },
    langTextLight: { fontFamily: fontFamily, fontSize: 9.5, lineHeight: 1.45, color: "#f1f5f9" },
    // Professional header
    proPage: { paddingTop: 34, paddingBottom: 34, paddingLeft: 38, paddingRight: 38, backgroundColor: "#ffffff" },
    proHeader: { alignItems: "center", borderBottomWidth: 2, borderBottomColor: accent, paddingBottom: 11 },
    proName: { fontFamily: fontFamilyBold, fontSize: 24, lineHeight: 1.15, color: INK, textAlign: "center" },
    proTitle: {
      fontFamily: fontFamilyBold,
      fontSize: 10.5,
      letterSpacing: 2.2,
      textTransform: "uppercase",
      color: accent,
      textAlign: "center",
      marginTop: 4,
    },
    contactRow: { flexDirection: "row", flexWrap: "wrap", justifyContent: "center", marginTop: 7 },
    contactText: { fontFamily: fontFamily, fontSize: 9.5, color: MUTED },
    contactLink: { fontFamily: fontFamily, fontSize: 9.5, color: BODY, textDecoration: "none" },
    contactSep: { fontFamily: fontFamily, fontSize: 9.5, color: FAINT, marginHorizontal: 5 },
    proSummary: { fontFamily: fontFamily, fontSize: 10, lineHeight: 1.5, color: BODY, textAlign: "center", marginTop: 7, maxWidth: 470, alignSelf: "center" },
    centerTitleWrap: { alignItems: "center" },
    twoCol: { flexDirection: "row", marginTop: 17 },
    twoColLeft: { width: "50%", paddingRight: 18 },
    twoColRight: { width: "50%" },
    // Minimal
    minPage: { paddingTop: 40, paddingBottom: 40, paddingLeft: 42, paddingRight: 42, backgroundColor: "#ffffff" },
    minName: { fontFamily: "Times-Bold", fontSize: 25, lineHeight: 1.15, color: INK },
    minTitle: {
      fontFamily: fontFamilyBold,
      fontSize: 10,
      letterSpacing: 2.8,
      textTransform: "uppercase",
      color: accent,
      marginTop: 5,
    },
    minContact: { fontFamily: fontFamily, fontSize: 9.5, color: MUTED, marginTop: 9 },
    minSummary: { fontFamily: fontFamily, fontSize: 10.5, lineHeight: 1.55, color: BODY, marginTop: 7, maxWidth: 440 },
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
    sidebarName: { fontFamily: fontFamilyBold, fontSize: 20, lineHeight: 1.25, color: "#ffffff" },
    sidebarTitle: {
      fontFamily: fontFamilyBold,
      fontSize: 9,
      letterSpacing: 1.4,
      textTransform: "uppercase",
      color: "#e2e8f0",
      marginTop: 4,
      lineHeight: 1.4,
    },
    sidebarSection: { marginTop: 20 },
    sidebarTitleText: { fontFamily: fontFamilyBold, fontSize: 9.5, letterSpacing: 1.7, textTransform: "uppercase", color: "#ffffff" },
    sidebarRule: { width: 23, height: 2, backgroundColor: "#ffffff", marginTop: 4 },
    sidebarContactItem: { fontFamily: fontFamily, fontSize: 9.5, lineHeight: 1.5, color: "#f1f5f9", marginTop: 4 },
    sidebarLink: { fontFamily: fontFamily, fontSize: 9.5, lineHeight: 1.5, color: "#ffffff", textDecoration: "none", marginTop: 4 },
    mainCol: { marginLeft: 191, paddingTop: 26, paddingBottom: 26, paddingLeft: 24, paddingRight: 24 },
    // Photos
    photoCircle: { width: 64, height: 64, borderRadius: 32 },
    photoSidebar: { width: 76, height: 76, borderRadius: 38, borderWidth: 2, borderColor: "#ffffff80", marginBottom: 12 },
    photoSquare: { width: 52, height: 52, borderRadius: 6 },
    // Executive
    execPage: { paddingTop: 36, paddingBottom: 36, paddingLeft: 40, paddingRight: 40, backgroundColor: "#ffffff" },
    execName: { fontFamily: "Times-Bold", fontSize: 26, lineHeight: 1.15, color: INK },
    execTitle: {
      fontFamily: fontFamilyBold,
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
    creativeName: { fontFamily: fontFamilyBold, fontSize: 23, lineHeight: 1.2, color: "#ffffff" },
    creativeTitle: {
      fontFamily: fontFamilyBold,
      fontSize: 10,
      letterSpacing: 2,
      textTransform: "uppercase",
      color: "#e2e8f0",
      marginTop: 4,
    },
    creativeContact: { fontFamily: fontFamily, fontSize: 9.5, lineHeight: 1.5, color: "#f1f5f9", marginTop: 7 },
    // Compact
    compactPage: { paddingTop: 28, paddingBottom: 28, paddingLeft: 32, paddingRight: 32, backgroundColor: "#ffffff" },
    compactName: { fontFamily: fontFamilyBold, fontSize: 19, lineHeight: 1.2, color: INK },
    compactTitle: {
      fontFamily: fontFamilyBold,
      fontSize: 9.5,
      letterSpacing: 1.6,
      textTransform: "uppercase",
      color: BODY,
      marginTop: 3,
    },
    compactContact: { fontFamily: fontFamily, fontSize: 9, color: MUTED, marginTop: 5 },
    compactInline: { fontFamily: fontFamily, fontSize: 9.5, lineHeight: 1.5, color: BODY, marginTop: 11 },
    compactInlineStrong: { fontFamily: fontFamilyBold, color: INK },
  });
}

type Styles = ReturnType<typeof makeStyles>;

function SectionTitle({ s, children, light = false, center = false }: { s: Styles; children: string; light?: boolean; center?: boolean }) {
  const titleStyle = light ? s.sidebarTitleText : s.sectionTitle;
  if (center) {
    return (
      <View style={s.centerTitleWrap}>
        <Text style={titleStyle}>{children}</Text>
        <View style={[s.sectionRule, { alignSelf: "center" }]} />
      </View>
    );
  }
  return (
    <View>
      <Text style={titleStyle}>{children}</Text>
      <View style={light ? s.sidebarRule : s.sectionRule} />
    </View>
  );
}

function Bullets({ s, text, light = false }: { s: Styles; text: string; light?: boolean }) {
  const lines = bulletLines(text);
  if (lines.length === 0) return null;
  return (
    <View style={s.bullets}>
      {lines.map((line, i) => (
        <View key={i} style={s.bulletRow}>
          <Text style={light ? s.bulletDotLight : s.bulletDot}>•</Text>
          <Text style={light ? s.bulletTextLight : s.bulletText}>{line}</Text>
        </View>
      ))}
    </View>
  );
}

function ExperienceBlock({ s, data }: { s: Styles; data: CVData }) {
  const items = data.experience.filter((e) => e.role || e.company);
  if (items.length === 0) return null;
  return (
    <View style={s.section}>
      <SectionTitle s={s}>{cvLabels(data.language).experience}</SectionTitle>
      {items.map((e) => (
        <View key={e.id} style={s.entry} wrap={false}>
          <View style={s.entryHead}>
            <Text style={s.entryTitle}>{e.role || "Role"}</Text>
            <Text style={s.entryDate}>{dateRange(e.start, e.end, e.current, cvLabels(data.language).present)}</Text>
          </View>
          {e.company ? <Text style={s.entryOrg}>{e.company}</Text> : null}
          <Bullets s={s} text={e.description} />
        </View>
      ))}
    </View>
  );
}

function EducationBlock({ s, data }: { s: Styles; data: CVData }) {
  const items = data.education.filter((e) => e.school);
  if (items.length === 0) return null;
  return (
    <View style={s.section}>
      <SectionTitle s={s}>{cvLabels(data.language).education}</SectionTitle>
      {items.map((e) => (
        <View key={e.id} style={s.entry} wrap={false}>
          <View style={s.entryHead}>
            <Text style={s.entryTitle}>{e.school}</Text>
            <Text style={s.entryDate}>{dateRange(e.start, e.end)}</Text>
          </View>
          {[e.degree, e.field].filter(Boolean).length > 0 ? (
            <Text style={s.entryMeta}>{[e.degree, e.field].filter(Boolean).join(", ")}</Text>
          ) : null}
          <Bullets s={s} text={e.description} />
        </View>
      ))}
    </View>
  );
}

function ProjectsBlock({ s, data }: { s: Styles; data: CVData }) {
  const items = data.projects.filter((p) => p.name);
  if (items.length === 0) return null;
  return (
    <View style={s.section}>
      <SectionTitle s={s}>{cvLabels(data.language).projects}</SectionTitle>
      {items.map((p) => {
        const href = p.link ? safeHttpsUrl(p.link) : undefined;
        return (
          <View key={p.id} style={s.entry} wrap={false}>
            <View style={s.entryHead}>
              <Text style={s.entryTitle}>{p.name}</Text>
              {p.link ? (
                href ? (
                  <Link src={href} style={s.projectLink}>{p.link}</Link>
                ) : (
                  <Text style={s.projectLink}>{p.link}</Text>
                )
              ) : null}
            </View>
            <Bullets s={s} text={p.description} />
          </View>
        );
      })}
    </View>
  );
}

function SkillsBlock({ s, data, light = false }: { s: Styles; data: CVData; light?: boolean }) {
  if (data.skills.length === 0) return null;
  return (
    <View>
      <SectionTitle s={s} light={light}>{cvLabels(data.language).skills}</SectionTitle>
      <View style={s.chipRow}>
        {data.skills.map((skill, i) => (
          <View key={i} style={light ? s.chipLight : s.chip}>
            <Text style={light ? s.chipTextLight : s.chipText}>{skill}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

function LanguagesBlock({ s, data, light = false }: { s: Styles; data: CVData; light?: boolean }) {
  if (data.languages.length === 0) return null;
  return (
    <View>
      <SectionTitle s={s} light={light}>{cvLabels(data.language).languages}</SectionTitle>
      <View style={{ marginTop: 5 }}>
        {data.languages.map((lang, i) => (
          <View key={i} style={s.langItem}>
            <Text style={light ? s.bulletDotLight : s.bulletDot}>•</Text>
            <Text style={light ? s.langTextLight : s.langText}>{lang}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

function ContactLine({ s, data }: { s: Styles; data: CVData }) {
  const items = contactItems(data);
  if (items.length === 0) return null;
  return (
    <View style={s.contactRow}>
      {items.map((item, i) => (
        <View key={item.kind} style={{ flexDirection: "row", alignItems: "center" }}>
          {i > 0 ? <Text style={s.contactSep}>·</Text> : null}
          {item.href ? (
            <Link src={item.href} style={s.contactLink}>{item.label}</Link>
          ) : (
            <Text style={s.contactText}>{item.label}</Text>
          )}
        </View>
      ))}
    </View>
  );
}

/** Concatenate all user-entered text from CV data for Bengali script detection. */
function allText(data: CVData): string {
  const parts: string[] = [
    data.fullName,
    data.title,
    data.email,
    data.phone,
    data.location,
    data.website,
    data.summary,
    ...data.skills,
    ...data.languages,
    ...data.experience.map((e) => `${e.role} ${e.company} ${e.start} ${e.end} ${e.description}`),
    ...data.education.map((e) => `${e.school} ${e.degree} ${e.field} ${e.start} ${e.end} ${e.description}`),
    ...data.projects.map((p) => `${p.name} ${p.link} ${p.description}`),
  ];
  return parts.join(" ");
}

export default function CVDocument({ data, fontFamily }: { data: CVData; fontFamily?: string }) {
  const accent = data.accent;
  const ff = fontFamily || pdfFontFamily(allText(data));
  const ffBold = fontFamily || pdfFontFamilyBold(allText(data));
  const s = makeStyles(accent, ff, ffBold);
  const name = data.fullName.trim() || "Your Name";
  const docTitle = `${name}${data.title.trim() ? ` — ${data.title.trim()}` : ""} — CV`;
  const labels = cvLabels(data.language);
  const photo = photoSrc(data.photo);

  if (data.template === "modern") {
    const contacts = contactItems(data);
    return (
      <Document title={docTitle} author={name} subject={data.title.trim() || "Curriculum Vitae"} creator="QuickCV.cv" keywords="CV, curriculum vitae, resume">
        <Page size="A4" style={s.modernPage}>
          <View style={s.sidebar} fixed>
            {photo ? <PdfImage src={photo} style={s.photoSidebar} cache /> : null}
            <Text style={s.sidebarName}>{name}</Text>
            {data.title.trim() ? <Text style={s.sidebarTitle}>{data.title}</Text> : null}
            {contacts.length > 0 ? (
              <View style={s.sidebarSection}>
                <SectionTitle s={s} light>{labels.contact}</SectionTitle>
                <View style={{ marginTop: 3 }}>
                  {contacts.map((item) =>
                    item.href ? (
                      <Link key={item.kind} src={item.href} style={s.sidebarLink}>{item.label}</Link>
                    ) : (
                      <Text key={item.kind} style={s.sidebarContactItem}>{item.label}</Text>
                    ),
                  )}
                </View>
              </View>
            ) : null}
            <View style={s.sidebarSection}>
              <SkillsBlock s={s} data={data} light />
            </View>
            {data.languages.length > 0 ? (
              <View style={s.sidebarSection}>
                <LanguagesBlock s={s} data={data} light />
              </View>
            ) : null}
          </View>
          <View style={s.mainCol}>
            {data.summary.trim() ? (
              <View>
                <SectionTitle s={s}>{labels.profile}</SectionTitle>
                <Text style={s.summary}>{data.summary}</Text>
              </View>
            ) : null}
            <ExperienceBlock s={s} data={data} />
            <EducationBlock s={s} data={data} />
            <ProjectsBlock s={s} data={data} />
          </View>
        </Page>
      </Document>
    );
  }

  if (data.template === "minimal") {
    const contacts = contactItems(data).map((c) => c.label).join("  ·  ");
    return (
      <Document title={docTitle} author={name} subject={data.title.trim() || "Curriculum Vitae"} creator="QuickCV.cv" keywords="CV, curriculum vitae, resume">
        <Page size="A4" style={s.minPage}>
          <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" }}>
            <View style={{ flex: 1, paddingRight: 16 }}>
              <Text style={s.minName}>{name}</Text>
              {data.title.trim() ? <Text style={s.minTitle}>{data.title}</Text> : null}
              {contacts ? <Text style={s.minContact}>{contacts}</Text> : null}
            </View>
            {photo ? <PdfImage src={photo} style={s.photoCircle} cache /> : null}
          </View>
          {data.summary.trim() ? (
            <View style={s.section}>
              <SectionTitle s={s}>{labels.profile}</SectionTitle>
              <Text style={s.minSummary}>{data.summary}</Text>
            </View>
          ) : null}
          <ExperienceBlock s={s} data={data} />
          <EducationBlock s={s} data={data} />
          <ProjectsBlock s={s} data={data} />
          <View style={s.twoCol}>
            <View style={s.twoColLeft}>
              <SkillsBlock s={s} data={data} />
            </View>
            <View style={s.twoColRight}>
              <LanguagesBlock s={s} data={data} />
            </View>
          </View>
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
              <Text style={s.execName}>{name}</Text>
              {data.title.trim() ? <Text style={s.execTitle}>{data.title}</Text> : null}
              {contacts ? <Text style={s.minContact}>{contacts}</Text> : null}
            </View>
            {photo ? <PdfImage src={photo} style={[s.photoCircle, { borderWidth: 1.5, borderColor: accent }]} cache /> : null}
          </View>
          <View style={{ borderBottomWidth: 0.5, borderBottomColor: "#cbd5e1", marginTop: 3 }} />
          {data.summary.trim() ? (
            <View style={s.section}>
              <SectionTitle s={s}>{labels.profile}</SectionTitle>
              <Text style={s.minSummary}>{data.summary}</Text>
            </View>
          ) : null}
          <ExperienceBlock s={s} data={data} />
          <EducationBlock s={s} data={data} />
          <ProjectsBlock s={s} data={data} />
          <View style={s.twoCol}>
            <View style={s.twoColLeft}>
              <SkillsBlock s={s} data={data} />
            </View>
            <View style={s.twoColRight}>
              <LanguagesBlock s={s} data={data} />
            </View>
          </View>
        </Page>
      </Document>
    );
  }

  if (data.template === "creative") {
    const contacts = contactItems(data).map((c) => c.label).join("  ·  ");
    return (
      <Document title={docTitle} author={name} subject={data.title.trim() || "Curriculum Vitae"} creator="QuickCV.cv" keywords="CV, curriculum vitae, resume">
        <Page size="A4" style={s.creativePage}>
          <View style={s.creativeBand}>
            {photo ? (
              <PdfImage src={photo} style={[s.photoCircle, { marginRight: 16, borderWidth: 2, borderColor: "#ffffff99" }]} cache />
            ) : null}
            <View style={{ flex: 1 }}>
              <Text style={s.creativeName}>{name}</Text>
              {data.title.trim() ? <Text style={s.creativeTitle}>{data.title}</Text> : null}
              {contacts ? <Text style={s.creativeContact}>{contacts}</Text> : null}
            </View>
          </View>
          <View style={s.creativeBody}>
            {data.summary.trim() ? (
              <View>
                <SectionTitle s={s}>{labels.profile}</SectionTitle>
                <Text style={s.summary}>{data.summary}</Text>
              </View>
            ) : null}
            <ExperienceBlock s={s} data={data} />
            <EducationBlock s={s} data={data} />
            <ProjectsBlock s={s} data={data} />
            <View style={s.twoCol}>
              <View style={s.twoColLeft}>
                <SkillsBlock s={s} data={data} />
              </View>
              <View style={s.twoColRight}>
                <LanguagesBlock s={s} data={data} />
              </View>
            </View>
          </View>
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
              <Text style={s.compactName}>{name}</Text>
              {data.title.trim() ? <Text style={s.compactTitle}>{data.title}</Text> : null}
              {contacts ? <Text style={s.compactContact}>{contacts}</Text> : null}
            </View>
            {photo ? <PdfImage src={photo} style={s.photoSquare} cache /> : null}
          </View>
          {data.summary.trim() ? (
            <View style={{ marginTop: 11 }}>
              <SectionTitle s={s}>{labels.profile}</SectionTitle>
              <Text style={s.summary}>{data.summary}</Text>
            </View>
          ) : null}
          <ExperienceBlock s={s} data={data} />
          <EducationBlock s={s} data={data} />
          <ProjectsBlock s={s} data={data} />
          {data.skills.length > 0 ? (
            <Text style={s.compactInline}>
              <Text style={s.compactInlineStrong}>{`${labels.skills}: `}</Text>
              {data.skills.join(" · ")}
            </Text>
          ) : null}
          {data.languages.length > 0 ? (
            <Text style={s.compactInline}>
              <Text style={s.compactInlineStrong}>{`${labels.languages}: `}</Text>
              {data.languages.join(" · ")}
            </Text>
          ) : null}
        </Page>
      </Document>
    );
  }

  return (
    <Document title={docTitle} author={name} subject={data.title.trim() || "Curriculum Vitae"} creator="QuickCV.cv" keywords="CV, curriculum vitae, resume">
      <Page size="A4" style={s.proPage}>
        <View style={s.proHeader}>
          {photo ? <PdfImage src={photo} style={[s.photoCircle, { marginBottom: 8 }]} cache /> : null}
          <Text style={s.proName}>{name}</Text>
          {data.title.trim() ? <Text style={s.proTitle}>{data.title}</Text> : null}
          <ContactLine s={s} data={data} />
        </View>
        {data.summary.trim() ? (
          <View style={s.section}>
            <SectionTitle s={s} center>{labels.profile}</SectionTitle>
            <Text style={s.proSummary}>{data.summary}</Text>
          </View>
        ) : null}
        <ExperienceBlock s={s} data={data} />
        <EducationBlock s={s} data={data} />
        <ProjectsBlock s={s} data={data} />
        <View style={s.twoCol}>
          <View style={s.twoColLeft}>
            <SkillsBlock s={s} data={data} />
          </View>
          <View style={s.twoColRight}>
            <LanguagesBlock s={s} data={data} />
          </View>
        </View>
      </Page>
    </Document>
  );
}
