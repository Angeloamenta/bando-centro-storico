import AssessorePhoto from "../AssessorePhoto";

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

/**
 * Hero della home. Desktop: nome+badge a sinistra, foto a destra, titolo
 * del bando a tutta larghezza sotto, strip dati in chiusura.
 * Mobile: composizione a manifesto centrata (targa → titolo → foto → nome).
 */
export default function HeroAlt2() {
  return (
    <section
      id="hero"
      className="a2-hero-section"
      style={{
        color: "#ffffff",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div className="a2-hero-inner">
        <div className="a2-hero-top">
          <div>
            <div className="a2-hero-badge a2-badge-desktop">
              L.R. 61/81 · Settori 1–6
            </div>
            <div className="a2-hero-name">Giovanni Gurrieri</div>
            <div
              style={{
                display: "inline-block",
                fontSize: 14,
                color: "#ffffff",
                background: "#276FBF",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                padding: "7px 16px",
                borderRadius: 999,
                marginTop: 14,
              }}
            >
              Assessore al Centro Storico
            </div>
          </div>
          <div className="a2-hero-photo">
            <AssessorePhoto size={300} shape="square" />
          </div>
        </div>

        <div>
          <div className="a2-hero-badge a2-badge-mobile">
            L.R. 61/81 · Settori 1–6
          </div>
          <h1 className="a2-hero-title">
            <span style={{ color: "#D66853" }}>Bando Centro Storico</span>
            <br />
            <span className="a2-hero-title-sub">
              Contributi per il recupero{" "}
              <span style={{ whiteSpace: "nowrap" }}>
                dell&apos;edilizia abitativa
              </span>
            </span>
          </h1>
        </div>
      </div>

      <div
        style={{
          borderTop: "1px solid rgba(255,255,255,0.14)",
          position: "relative",
        }}
      >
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
