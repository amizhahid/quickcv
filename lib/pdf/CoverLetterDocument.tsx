import { Document, Page, StyleSheet, Text, View } from "@react-pdf/renderer";
import type { CoverLetterData } from "@/lib/cover-letter";
import { coverLetterSubject, coverLetterYourName } from "@/lib/cover-letter";
import { BENGALI_SANS_FAMILY, containsBengali, splitScriptRuns } from "@/lib/pdf/fonts";

const INK = "#0f172a";
const BODY = "#334155";
const MUTED = "#64748b";

function safeAccent(accent: string): string {
  return /^#[0-9a-fA-F]{6}$/.test(accent) ? accent : "#1e3a5f";
}

function T({ bengali, st, children }: { bengali: boolean; st: Record<string, unknown>; children: string }) {
  const text = String(children ?? "");
  if (!bengali || !containsBengali(text)) return <Text style={st as never}>{text}</Text>;
  const runs = splitScriptRuns(text);
  const bnStyle = { ...st, fontFamily: BENGALI_SANS_FAMILY, letterSpacing: 0, textTransform: "none" as const };
  if (runs.length === 1) return <Text style={bnStyle as never}>{text}</Text>;
  return (
    <Text style={st as never}>
      {runs.map((run, i) =>
        run.kind === "bengali" ? (
          <Text key={i} style={bnStyle as never}>{run.text}</Text>
        ) : (
          <Text key={i} style={st as never}>{run.text}</Text>
        ),
      )}
    </Text>
  );
}

const styles = StyleSheet.create({
  page: { paddingTop: 54, paddingBottom: 54, paddingLeft: 58, paddingRight: 58, backgroundColor: "#ffffff" },
  name: { fontFamily: "Helvetica-Bold", fontSize: 22, lineHeight: 1.2, color: INK },
  contact: { fontSize: 9.5, lineHeight: 1.5, color: MUTED, marginTop: 5 },
  rule: { height: 2, marginTop: 10, marginBottom: 16 },
  date: { fontSize: 10, color: MUTED, textAlign: "right", marginBottom: 14 },
  recipient: { fontSize: 10.5, lineHeight: 1.5, color: BODY },
  subject: { fontFamily: "Helvetica-Bold", fontSize: 11, marginTop: 14, marginBottom: 10 },
  greeting: { fontSize: 10.5, color: INK, marginTop: 12, marginBottom: 8 },
  para: { fontSize: 10.5, lineHeight: 1.65, color: BODY, marginBottom: 9 },
  closing: { fontSize: 10.5, color: BODY, marginTop: 14 },
  signature: { fontFamily: "Helvetica-Bold", fontSize: 11.5, color: INK, marginTop: 22 },
});

export default function CoverLetterDocument({ data }: { data: CoverLetterData }) {
  const accent = safeAccent(data.accent);
  const subject = coverLetterSubject(data);
  const bengali = data.language === "bn" || containsBengali("" + [data.signatureName, data.contact, data.recipientName, data.company, data.address, data.jobTitle, data.date, data.greeting, data.body, data.closing].join("\n"));
  const name = data.signatureName.trim() || coverLetterYourName(data.language);
  const contactLines = data.contact.split("\n").map((l) => l.trim()).filter(Boolean);
  const paragraphs = data.body.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
  const recipientLines = [data.recipientName, data.company, data.address].map((l) => l.trim()).filter(Boolean);
  return (
    <Document title={`${name} — ${data.fileLabel?.trim() || "Cover Letter"}`} author={name} creator="QuickCV.cv" subject={data.jobTitle.trim() || "Cover Letter"}>
      <Page size="A4" style={styles.page}>
        <View>
          <T bengali={bengali} st={styles.name}>{name}</T>
          {contactLines.length > 0 ? (
            <T bengali={bengali} st={styles.contact}>{contactLines.join("  ·  ")}</T>
          ) : null}
        </View>
        <View style={{ ...styles.rule, backgroundColor: accent }} />
        {data.date.trim() ? <T bengali={bengali} st={styles.date}>{data.date.trim()}</T> : null}
        {recipientLines.length > 0 ? (
          <View>
            {recipientLines.map((line, i) => (
              <Text key={i} style={{ ...styles.recipient, ...(i === 0 ? { fontFamily: "Helvetica-Bold", color: INK } : {}) } as never}>
                <T bengali={bengali} st={{ fontSize: 10.5, lineHeight: 1.5, color: i === 0 ? INK : BODY, ...(i === 0 ? { fontFamily: "Helvetica-Bold" } : {}) }}>{line}</T>
              </Text>
            ))}
          </View>
        ) : null}
        {subject ? (
          <T bengali={bengali} st={{ ...styles.subject, color: accent }}>{subject}</T>
        ) : null}
        {data.greeting.trim() ? <T bengali={bengali} st={styles.greeting}>{data.greeting.trim()}</T> : null}
        {paragraphs.map((p, i) => (
          <T key={i} bengali={bengali} st={styles.para}>{p}</T>
        ))}
        {data.closing.trim() ? <T bengali={bengali} st={styles.closing}>{data.closing.trim()}</T> : null}
        <T bengali={bengali} st={styles.signature}>{data.signatureName.trim() || name}</T>
      </Page>
    </Document>
  );
}
