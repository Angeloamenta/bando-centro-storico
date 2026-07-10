import AssessorePhoto from "./AssessorePhoto";

const stats = [
  { value: "800.000 €", label: "Dotazione complessiva" },
  { value: "35.000 €", label: "Tetto massimo interni" },
  { value: "30%", label: "Della spesa documentata" },
  { value: "5 anni", label: "Obbligo di residenza" },
];

/**
 * Hero secondo lo schizzo: ~1 viewport.
 * In alto: nome e titolo (2) a sinistra, foto grande (1) a destra.
 * Sotto, a tutta larghezza: titolo del bando (3) + CTA.
 * Pattern "pianta" in overlay chiaro dietro il titolo.
 */
export default function HeroAlt() {
  return (
    <section
      id="hero"
      style={{
        background:
          "linear-gradient(180deg,#0f2547 0%,#183059 100%)",
        color: "#ffffff",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Pattern pianta in overlay, sotto il contenuto */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          background: "url('/map-pattern-light.svg') repeat",
          backgroundSize: "1400px 1400px",
          opacity: 0.35,
          pointerEvents: "none",
        }}
      />
      <div className="hero-alt-inner">
        {/* Riga alta: 2 (nome/titolo) + 1 (foto grande) */}
        <div className="hero-alt-top">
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
                marginBottom: 26,
              }}
            >
              <span style={{ color: "#D66853", fontSize: 14, lineHeight: 1 }}>
                ✳
              </span>
              L.R. 61/81 · Settori 1–6
            </div>
            <div className="hero-alt-name">
              Giovanni
              <span className="hero-alt-surname">Gurrieri</span>
            </div>
            <div
              style={{
                fontSize: 14,
                color: "#c2d1e4",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                marginTop: 12,
              }}
            >
              Assessore al Centro Storico
            </div>
          </div>
          <div className="hero-alt-photo">
            <AssessorePhoto size={300} shape="square" />
          </div>
        </div>

        {/* 3: titolo del bando a tutta larghezza */}
        <div>
          <h1 className="hero-alt-title">
            <span style={{ color: "#D66853" }}>Bando Centro Storico</span>
            <br />
            Contributi per il recupero dell&apos;edilizia abitativa
          </h1>
          {/* CTA nascoste temporaneamente — da sistemare in seguito
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            <a href="#assistente" className="btn-copper">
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
          */}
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
