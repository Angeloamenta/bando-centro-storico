import AssessorePhoto from "./AssessorePhoto";

const stats = [
  {
    value: "800.000 €",
    label: "Dotazione complessiva",
    icon: "/icone/icona-dotazione.svg",
  },
  {
    value: "35.000 €",
    label: "Tetto massimo interni",
    icon: "/icone/icona-tetto.svg",
  },
  {
    value: "30%",
    label: "Della spesa documentata",
    icon: "/icone/icona-spesa.svg",
  },
  {
    value: "5 anni",
    label: "Obbligo di residenza",
    icon: "/icone/icona-residenza.svg",
  },
];

const arrowSvg = (
  <svg
    width="13"
    height="13"
    viewBox="0 0 14 14"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden
    style={{ display: "block" }}
  >
    <path
      d="M2 7h9.5M8 3.5 11.5 7 8 10.5"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default function Hero() {
  return (
    <section id="hero" className="classic-hero-bg" style={{ color: "#ffffff" }}>
      <div className="hero-grid">
        <div>
          {/* Evidenziatore copper come nelle grafiche della campagna */}
          <div
            style={{
              display: "inline-block",
              fontSize: 17,
              fontWeight: 500,
              color: "#ffffff",
              background: "#D66853",
              padding: "5px 12px",
              borderRadius: 2,
              marginBottom: 30,
            }}
          >
            L.R. 61/81 · Settori 1–6
          </div>
          <h1 className="hero-title">
            <span style={{ color: "#D66853", whiteSpace: "nowrap" }}>
              Bando Centro Storico
            </span>
            <br />
            Contributi per il recupero{" "}
            <span style={{ whiteSpace: "nowrap" }}>
              dell&apos;edilizia abitativa
            </span>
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
          <div style={{ display: "flex", gap: 18, flexWrap: "wrap" }}>
            <a href="#requisiti" className="ref-cta">
              <span className="ref-cta-circle">{arrowSvg}</span>
              <span className="ref-cta-pill">Verifica se rientri</span>
            </a>
            <a href="#faq" className="ref-cta">
              <span className="ref-cta-circle">{arrowSvg}</span>
              <span className="ref-cta-pill ref-cta-pill-ghost">
                Leggi le FAQ
              </span>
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
          <AssessorePhoto size={220} shape="square" />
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
            <div key={s.label} className="a2-stat">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.icon} alt="" aria-hidden className="a2-stat-icon" />
              <div>
                <div className="a2-stat-value">{s.value}</div>
                <div className="mono a2-stat-label">{s.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
