/** Shared 1200×630 social-share artwork (Open Graph + Twitter cards). */
export function OGImage() {
  const bar = (w: number, color = "#e2e8f0", h = 10) => ({
    width: w,
    height: h,
    borderRadius: 5,
    backgroundColor: color,
  });

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        padding: "64px 72px",
        backgroundImage: "linear-gradient(130deg, #312e81 0%, #4f46e5 55%, #2563eb 100%)",
        fontFamily: "sans-serif",
      }}
    >
      {/* Left: headline */}
      <div style={{ display: "flex", flexDirection: "column", width: 620 }}>
        <div style={{ display: "flex", fontSize: 34, fontWeight: 700, color: "#ffffff", marginBottom: 36 }}>
          QuickCV<span style={{ color: "#a5b4fc" }}>.cv</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 66, fontWeight: 700, lineHeight: 1.08, color: "#ffffff" }}>
          <span>Create your CV.</span>
          <span>Share it with one link.</span>
        </div>
        <div style={{ display: "flex", fontSize: 29, color: "#e0e7ff", marginTop: 28 }}>
          Free PDF download · No signup · Ready in minutes
        </div>
        <div style={{ display: "flex", marginTop: 36 }}>
          {["3 templates", "ATS-friendly", "Free forever"].map((t) => (
            <div
              key={t}
              style={{
                display: "flex",
                fontSize: 22,
                fontWeight: 600,
                color: "#ffffff",
                border: "2px solid rgba(255,255,255,0.45)",
                borderRadius: 999,
                padding: "8px 20px",
                marginRight: 12,
              }}
            >
              {t}
            </div>
          ))}
        </div>
      </div>

      {/* Right: CV card mock */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          width: 360,
          backgroundColor: "#ffffff",
          borderRadius: 24,
          padding: "34px 34px",
          marginLeft: 56,
        }}
      >
        <div style={bar(190, "#1e293b", 24)} />
        <div style={{ ...bar(120, "#4f46e5", 12), marginTop: 12 }} />
        <div style={{ width: "100%", height: 3, backgroundColor: "#4f46e5", borderRadius: 2, marginTop: 20, marginBottom: 22 }} />
        <div style={{ display: "flex", fontSize: 15, fontWeight: 700, letterSpacing: 3, color: "#4f46e5" }}>EXPERIENCE</div>
        <div style={{ ...bar(150, "#334155", 13), marginTop: 14 }} />
        <div style={{ ...bar(240), marginTop: 10 }} />
        <div style={{ ...bar(210), marginTop: 8 }} />
        <div style={{ ...bar(230), marginTop: 8 }} />
        <div style={{ display: "flex", fontSize: 15, fontWeight: 700, letterSpacing: 3, color: "#4f46e5", marginTop: 24 }}>SKILLS</div>
        <div style={{ display: "flex", marginTop: 12 }}>
          {["SEO", "Design", "Excel"].map((t) => (
            <div
              key={t}
              style={{
                display: "flex",
                fontSize: 17,
                fontWeight: 600,
                color: "#3730a3",
                backgroundColor: "#eef2ff",
                borderRadius: 999,
                padding: "6px 14px",
                marginRight: 8,
              }}
            >
              {t}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
