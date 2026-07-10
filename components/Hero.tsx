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
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: 18,
          }}
        >
          {/* Foto in cornice come nella home */}
          <div className="a2-hero-photo">
            <AssessorePhoto size={300} shape="square" />
          </div>
          <div
            style={{
              fontFamily: "var(--font-manrope), sans-serif",
              fontSize: 38,
              fontWeight: 200,
              letterSpacing: "-0.03em",
              lineHeight: 1,
              whiteSpace: "nowrap",
            }}
          >
            Giovanni Gurrieri
          </div>
          <div
            style={{
              display: "inline-block",
              fontSize: 13,
              color: "#ffffff",
              background: "#276FBF",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              padding: "7px 16px",
              borderRadius: 999,
            }}
          >
            Assessore al Centro Storico
          </div>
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
