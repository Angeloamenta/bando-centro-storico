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
 * Clone di HeroAlt per la pagina di lavoro /alternativa-2.
 * Classi CSS proprie (a2-*) per non impattare /alternativa.
 */
export default function HeroAlt2() {
  return (
    <section
      id="hero"
      className="a2-hero-section"
      style={{
        background: "#0f2547 url('/bg/bg-orizz-1.jpg') center / cover no-repeat",
        color: "#ffffff",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div className="a2-hero-inner">
        {/* Riga alta: 2 (nome/titolo) + 1 (foto grande) */}
        <div className="a2-hero-top">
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
                marginBottom: 26,
              }}
            >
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

        {/* 3: titolo del bando a tutta larghezza */}
        <div>
          <h1 className="a2-hero-title">
            <span style={{ color: "#D66853" }}>Bando Centro Storico</span>
            <br />
            Contributi per il recupero{" "}
            <span style={{ whiteSpace: "nowrap" }}>
              dell&apos;edilizia abitativa
            </span>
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
            <div
              key={s.label}
              style={{ display: "flex", alignItems: "center", gap: 16 }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={s.icon}
                alt=""
                aria-hidden
                style={{
                  width: 46,
                  height: 46,
                  flexShrink: 0,
                  display: "block",
                }}
              />
              <div>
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
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
