import AssessorePhoto from "./AssessorePhoto";

const stats = [
  { value: "800.000 €", label: "Dotazione complessiva" },
  { value: "35.000 €", label: "Tetto massimo interni" },
  { value: "30%", label: "Della spesa documentata" },
  { value: "5 anni", label: "Obbligo di residenza" },
];

export default function Hero() {
  return (
    <section
      id="hero"
      style={{
        background: "linear-gradient(180deg,#0f2547 0%,#183059 100%)",
        color: "#ffffff",
      }}
    >
      <div className="hero-grid">
        <div>
          <div
            className="mono"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              fontSize: 11,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              fontWeight: 500,
              color: "#ffffff",
              border: "1px solid rgba(255,255,255,0.35)",
              padding: "7px 14px",
              borderRadius: 2,
              marginBottom: 30,
            }}
          >
            <span style={{ color: "#D66853", fontSize: 14, lineHeight: 1 }}>
              ✳
            </span>
            L.R. 61/81 · Settori 1–6
          </div>
          <h1 className="hero-title">
            <span style={{ color: "#D66853" }}>Bando Centro Storico</span> —
            Contributi per il recupero dell&apos;edilizia abitativa
          </h1>
          <p
            style={{
              fontSize: 20,
              lineHeight: 1.55,
              color: "#d7e2f0",
              margin: "0 0 40px",
              maxWidth: "52ch",
            }}
          >
            Fino a 35.000 € per ristrutturare la tua casa nel cuore di Ragusa.
          </p>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            <a href="#requisiti" className="btn-copper">
              Verifica se rientri{" "}
              <span
                style={{
                  display: "inline-flex",
                  width: 22,
                  height: 22,
                  borderRadius: "50%",
                  background: "#ffffff",
                  color: "#D66853",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 14,
                }}
              >
                →
              </span>
            </a>
            <a href="#faq" className="btn-ghost">
              Leggi le FAQ
            </a>
          </div>
        </div>
        <div
          style={{
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.14)",
            backdropFilter: "blur(6px)",
            borderRadius: 2,
            padding: 32,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: 14,
          }}
        >
          <AssessorePhoto />
          <div>
            <div
              style={{
                fontFamily: "var(--font-manrope), sans-serif",
                fontSize: 22,
                fontWeight: 500,
              }}
            >
              Giovanni Gurrieri
            </div>
            <div
              style={{
                fontSize: 13,
                color: "#c2d1e4",
                letterSpacing: "0.05em",
                textTransform: "uppercase",
                marginTop: 4,
              }}
            >
              Assessore al Centro Storico
            </div>
          </div>
          <p
            style={{
              fontSize: 13,
              lineHeight: 1.55,
              color: "#c2d1e4",
              margin: 0,
              borderTop: "1px solid rgba(255,255,255,0.18)",
              paddingTop: 14,
            }}
          >
            Un impegno concreto del Comune di Ragusa per riportare vita e
            residenti nel centro storico.
          </p>
        </div>
      </div>
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.14)" }}>
        <div className="stats-grid">
          {stats.map((s) => (
            <div key={s.label}>
              <div
                style={{
                  fontSize: 34,
                  fontWeight: 200,
                  letterSpacing: "-0.03em",
                  color: "#ffffff",
                }}
              >
                {s.value}
              </div>
              <div
                className="mono"
                style={{
                  fontSize: 11,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "#8fa4c0",
                  marginTop: 6,
                }}
              >
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
