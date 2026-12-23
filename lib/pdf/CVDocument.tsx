import { Document, Link, Page, StyleSheet, Text, View } from "@react-pdf/renderer";
import type { CVData } from "@/lib/cv";

const INK = "#0f172a";
const BODY = "#475569";
const MUTED = "#64748b";
const FAINT = "#94a3b8";
const CHIP_BG = "#f1f5f9";
const CHIP_TX = "#334155";

function dateRange(start: string, end: string, current?: boolean): string {
  if (!start && !end && !current) return "";
  if (current) return `${start || "…"} — Present`;
  if (start && end) return `${start} — ${end}`;
  return start || end || "";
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

function makeStyles(accent: string) {
  return StyleSheet.create({
    // Generic blocks
    section: { marginTop: 17 },
    sectionTitle: {
      fontFamily: "Helvetica-Bold",
      fontSize: 9.5,
      letterSpacing: 1.7,
      textTransform: "uppercase",
      color: accent,
    },
    sectionRule: { width: 23, height: 2, backgroundColor: accent, marginTop: 4 },
    entry: { marginTop: 10 },
    entryHead: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" },
    entryTitle: { fontFamily: "Helvetica-Bold", fontSize: 11, color: INK, lineHeight: 1.25 },
    entryDate: { fontSize: 9, color: MUTED, marginLeft: 12 },
    entryOrg: { fontFamily: "Helvetica-Bold", fontSize: 9.5, color: accent, marginTop: 1 },
    entryMeta: { fontSize: 9.5, color: BODY, marginTop: 1, lineHeight: 1.4 },
    projectLink: { fontSize: 9, color: accent, marginLeft: 8, textDecoration: "none" },
    bullets: { marginTop: 4 },
    bulletRow: { flexDirection: "row", alignItems: "flex-start", marginTop: 2 },
    bulletDot: { width: 11, fontSize: 9.5, lineHeight: 1.45, color: BODY },
    bulletText: { flex: 1, fontSize: 9.5, lineHeight: 1.45, color: BODY },
    bulletDotLight: { width: 11, fontSize: 9.5, lineHeight: 1.45, color: "#f1f5f9" },
    bulletTextLight: { flex: 1, fontSize: 9.5, lineHeight: 1.45, color: "#f1f5f9" },
    summary: { fontSize: 10, lineHeight: 1.5, color: BODY, marginTop: 7 },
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
    chipText: { fontFamily: "Helvetica", fontSize: 9, color: CHIP_TX },
    chipLight: {
      borderWidth: 0.5,
      borderColor: "#ffffff80",
      borderRadius: 8,
      paddingHorizontal: 8,
      paddingVertical: 3,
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
    sidebarRule: { width: 23, height: 2, backgroundColor: "#ffffff", marginTop: 4 },
    sidebarContactItem: { fontSize: 9.5, lineHeight: 1.5, color: "#f1f5f9", marginTop: 4 },
    sidebarLink: { fontSize: 9.5, lineHeight: 1.5, color: "#ffffff", textDecoration: "none", marginTop: 4 },
    mainCol: { marginLeft: 191, paddingTop: 26, paddingBottom: 26, paddingLeft: 24, paddingRight: 24 },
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
      <SectionTitle s={s}>Experience</SectionTitle>
      {items.map((e) => (
        <View key={e.id} style={s.entry} wrap={false}>
          <View style={s.entryHead}>
            <Text style={s.entryTitle}>{e.role || "Role"}</Text>
            <Text style={s.entryDate}>{dateRange(e.start, e.end, e.current)}</Text>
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
      <SectionTitle s={s}>Education</SectionTitle>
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
      <SectionTitle s={s}>Projects</SectionTitle>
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
      <SectionTitle s={s} light={light}>Skills</SectionTitle>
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
      <SectionTitle s={s} light={light}>Languages</SectionTitle>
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

export default function CVDocument({ data }: { data: CVData }) {
  const accent = data.accent;
  const s = makeStyles(accent);
  const name = data.fullName.trim() || "Your Name";
  const docTitle = `${name}${data.title.trim() ? ` — ${data.title.trim()}` : ""} — CV`;

  if (data.template === "modern") {
    const contacts = contactItems(data);
    return (
      <Document title={docTitle} author={name} subject={data.title.trim() || "Curriculum Vitae"} creator="QuickCV.cv" keywords="CV, curriculum vitae, resume">
        <Page size="A4" style={s.modernPage}>
          <View style={s.sidebar} fixed>
            <Text style={s.sidebarName}>{name}</Text>
            {data.title.trim() ? <Text style={s.sidebarTitle}>{data.title}</Text> : null}
            {contacts.length > 0 ? (
              <View style={s.sidebarSection}>
                <SectionTitle s={s} light>Contact</SectionTitle>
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
                <SectionTitle s={s}>Profile</SectionTitle>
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
          <Text style={s.minName}>{name}</Text>
          {data.title.trim() ? <Text style={s.minTitle}>{data.title}</Text> : null}
          {contacts ? <Text style={s.minContact}>{contacts}</Text> : null}
          {data.summary.trim() ? (
            <View style={s.section}>
              <SectionTitle s={s}>Profile</SectionTitle>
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

  return (
    <Document title={docTitle} author={name} subject={data.title.trim() || "Curriculum Vitae"} creator="QuickCV.cv" keywords="CV, curriculum vitae, resume">
      <Page size="A4" style={s.proPage}>
        <View style={s.proHeader}>
          <Text style={s.proName}>{name}</Text>
          {data.title.trim() ? <Text style={s.proTitle}>{data.title}</Text> : null}
          <ContactLine s={s} data={data} />
        </View>
        {data.summary.trim() ? (
          <View style={s.section}>
            <SectionTitle s={s} center>Profile</SectionTitle>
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
