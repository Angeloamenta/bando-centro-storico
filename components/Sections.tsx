import { requisiti, steps, timeline } from "@/lib/bando-data";

const arrowPill = (
  <span
    style={{
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      width: 26,
      height: 26,
      borderRadius: "50%",
      border: "2px solid #D66853",
      color: "#D66853",
      flexShrink: 0,
    }}
  >
    <svg
      width="12"
      height="12"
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
  </span>
);

export function CosE() {
  return (
    <section
      id="cose"
      style={{
        background: "#ffffff",
        borderBottom: "1px solid rgba(39,45,45,0.08)",
      }}
    >
      <div className="wrap cose-grid">
        <h2 className="h2">Cos&apos;è il contributo</h2>
        <div>
          <p
            style={{
              fontSize: 17,
              lineHeight: 1.65,
              margin: "0 0 14px",
              color: "#33445c",
            }}
          >
            Il Comune di Ragusa, nell&apos;ambito della Legge Regionale 61/81,
            mette a disposizione <strong>800.000 €</strong> di contributi a
            fondo perduto per il recupero di immobili residenziali nel centro
            storico. L&apos;obiettivo: sostenere chi sceglie di abitare e
            investire nel cuore della città.
          </p>
          <a
            href="#assistente"
            style={{
              fontSize: 14,
              fontWeight: 600,
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              textDecoration: "none",
            }}
          >
            Hai un dubbio? Chiedi all&apos;assistente {arrowPill}
          </a>
        </div>
      </div>
    </section>
  );
}

export function Requisiti() {
  return (
    <section
      id="requisiti"
      style={{
        background:
          "#F6F4F3 url('/bg/bg-orizz-9.jpg') right center / cover no-repeat",
      }}
    >
      <div className="wrap">
        <h2 className="h2" style={{ margin: "0 0 14px" }}>
          A chi si rivolge
        </h2>
        <p style={{ fontSize: 16, color: "#5d6a7a", margin: "0 0 32px" }}>
          I requisiti essenziali per presentare domanda.
        </p>
        <div className="grid-4">
          {requisiti.map((r) => (
            <div key={r.label} className="card">
              <div
                className="mono"
                style={{
                  fontSize: 11,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: "#D66853",
                  fontWeight: 500,
                  marginBottom: 12,
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <span
                  style={{
                    width: 18,
                    height: 1,
                    background: "#D66853",
                    display: "inline-block",
                  }}
                ></span>
                {r.label}
              </div>
              <div
                style={{
                  fontSize: 16,
                  lineHeight: 1.55,
                  color: "#272D2D",
                  fontWeight: 500,
                }}
              >
                {r.text}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Importi() {
  return (
    <section
      id="importi"
      style={{
        background: "#ffffff",
        borderTop: "1px solid rgba(39,45,45,0.08)",
        borderBottom: "1px solid rgba(39,45,45,0.08)",
      }}
    >
      <div className="wrap">
        <h2 className="h2" style={{ margin: "0 0 14px" }}>
          Quanto e per cosa
        </h2>
        <p style={{ fontSize: 16, color: "#5d6a7a", margin: "0 0 32px" }}>
          Il contributo copre fino al{" "}
          <strong>30% della spesa documentata</strong>, al netto di IVA. Puoi
          presentare due domande separate per lo stesso immobile.
        </p>
        <div className="grid-2">
          <div
            style={{
              border: "1px solid #276FBF",
              borderRadius: 2,
              padding: 36,
              background: "#276FBF",
              color: "#ffffff",
            }}
          >
            <div className="badge" style={{ marginBottom: 14 }}>
              Interni
            </div>
            <div
              style={{
                fontFamily: "var(--font-manrope), sans-serif",
                fontSize: 58,
                fontWeight: 200,
                color: "#ffffff",
                letterSpacing: "-0.04em",
                lineHeight: 1.05,
              }}
            >
              fino a 35.000 €
            </div>
            <p
              style={{
                fontSize: 15,
                lineHeight: 1.6,
                color: "rgba(255,255,255,0.92)",
                margin: "14px 0 0",
              }}
            >
              Ristrutturazione degli spazi interni dell&apos;abitazione,
              incluse opere di adeguamento ed efficienza energetica.
            </p>
          </div>
          <div
            style={{
              border: "1px solid #276FBF",
              borderRadius: 2,
              padding: 36,
              background: "#276FBF",
              color: "#ffffff",
            }}
          >
            <div className="badge" style={{ marginBottom: 14 }}>
              Prospetti e coperture
            </div>
            <div
              style={{
                fontFamily: "var(--font-manrope), sans-serif",
                fontSize: 58,
                fontWeight: 200,
                color: "#ffffff",
                letterSpacing: "-0.04em",
                lineHeight: 1.05,
              }}
            >
              fino a 20.000–25.000 €
            </div>
            <p
              style={{
                fontSize: 15,
                lineHeight: 1.6,
                color: "rgba(255,255,255,0.92)",
                margin: "14px 0 0",
              }}
            >
              20.000 € per edilizia di base, palazzetto o moderna; 25.000 € per
              tipologia palazzo.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ComeFareDomanda() {
  return (
    <section
      id="domanda"
      style={{
        background:
          "linear-gradient(rgba(214,104,83,0.82), rgba(214,104,83,0.82)), #D66853 url('/bg/bg-orizz-11.jpg') center / cover no-repeat",
        color: "#ffffff",
      }}
    >
      <div className="wrap">
        <h2 className="h2" style={{ margin: "0 0 32px" }}>
          Come fare domanda
        </h2>
        <div className="grid-4">
          {steps.map((s) => (
            <div key={s.n} className="card">
              <div
                style={{
                  fontSize: 44,
                  fontWeight: 200,
                  lineHeight: 1,
                  color: "#276FBF",
                  letterSpacing: "-0.03em",
                  marginBottom: 16,
                }}
              >
                0{s.n}
              </div>
              <div
                style={{
                  fontSize: 15,
                  fontWeight: 600,
                  marginBottom: 6,
                  color: "#272D2D",
                }}
              >
                {s.title}
              </div>
              <div style={{ fontSize: 14, lineHeight: 1.55, color: "#5d6a7a" }}>
                {s.text}
              </div>
            </div>
          ))}
        </div>
        <p
          style={{
            fontSize: 14,
            color: "rgba(255,255,255,0.92)",
            margin: "22px 0 0",
          }}
        >
          La domanda si presenta <strong>solo in digitale</strong>, via PEC a{" "}
          <a
            href="mailto:protocollo@pec.comune.ragusa.it"
            style={{ color: "#ffffff", fontWeight: 600 }}
          >
            protocollo@pec.comune.ragusa.it
          </a>
          , con i moduli del Comune.
        </p>
      </div>
    </section>
  );
}

export function Tempistiche() {
  return (
    <section
      id="tempistiche"
      style={{
        background:
          "linear-gradient(rgba(15,37,71,0.72), rgba(15,37,71,0.72)), #0f2547 url('/bg/bg-orizz-12.jpg') center / cover no-repeat",
        color: "#ffffff",
      }}
    >
      <div className="wrap">
        <h2 className="h2" style={{ margin: "0 0 36px" }}>
          Tempistiche
        </h2>
        <div className="timeline-grid">
          {timeline.map((t) => (
            <div key={t.n} className="timeline-item">
              <div
                style={{
                  fontSize: 52,
                  fontWeight: 200,
                  lineHeight: 1,
                  color: "#D66853",
                  letterSpacing: "-0.03em",
                  marginBottom: 16,
                }}
              >
                0{t.n}
              </div>
              <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 6 }}>
                {t.title}
              </div>
              <div
                style={{ fontSize: 13.5, lineHeight: 1.55, color: "#c2d1e4" }}
              >
                {t.text}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Documenti() {
  return (
    <section
      id="documenti"
      style={{
        background:
          "#F6F4F3 url('/bg/bg-orizz-4.jpg') right center / contain no-repeat",
        borderTop: "1px solid rgba(39,45,45,0.08)",
      }}
    >
      <div className="wrap">
        <h2 className="h2" style={{ margin: "0 0 32px" }}>
          Documenti e link ufficiali
        </h2>
        <div className="grid-4">
          <a
            href="/documenti/regolamento-contributi-centro-storico.pdf"
            download="Regolamento-Contributi-Centro-Storico-Ragusa.pdf"
            className="doc-card"
          >
            <div className="badge" style={{ marginBottom: 14 }}>
              PDF
            </div>
            <div style={{ fontSize: 15, fontWeight: 500, color: "#272D2D" }}>
              Regolamento comunale
            </div>
            <div
              className="mono"
              style={{ fontSize: 12, color: "#8a8577", marginTop: 6 }}
            >
              scarica il PDF · 04/08/2025
            </div>
          </a>
          {/* TODO: inserire il link alla modulistica */}
          <a href="#" className="doc-card">
            <div className="badge" style={{ marginBottom: 14 }}>
              Moduli
            </div>
            <div style={{ fontSize: 15, fontWeight: 500, color: "#272D2D" }}>
              Modulistica del Comune
            </div>
            <div
              className="mono"
              style={{ fontSize: 12, color: "#8a8577", marginTop: 6 }}
            >
              link da inserire
            </div>
          </a>
          <a href="https://www.comune.ragusa.it" className="doc-card">
            <div className="badge" style={{ marginBottom: 14 }}>
              Sito
            </div>
            <div style={{ fontSize: 15, fontWeight: 500, color: "#272D2D" }}>
              comune.ragusa.it
            </div>
            <div style={{ fontSize: 13, color: "#8a8577", marginTop: 6 }}>
              Portale istituzionale
            </div>
          </a>
          <div
            style={{
              border: "1px dashed #d3d7e0",
              borderRadius: 2,
              padding: 24,
              background: "rgba(255,255,255,0.6)",
            }}
          >
            <div
              style={{
                display: "inline-block",
                fontSize: 11,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#272D2D",
                background: "#e6e8ee",
                padding: "4px 10px",
                fontWeight: 600,
                marginBottom: 14,
                borderRadius: 999,
              }}
            >
              In arrivo
            </div>
            <div style={{ fontSize: 15, fontWeight: 600, color: "#5d6a7a" }}>
              Avviso Pubblico
            </div>
            <div style={{ fontSize: 13, color: "#8a8577", marginTop: 6 }}>
              Disponibile alla pubblicazione
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Contatti() {
  return (
    <section
      id="contatti"
      style={{
        background:
          "#F6F4F3 url('/bg/bg-orizz-8.jpg') right center / cover no-repeat",
        borderTop: "1px solid rgba(39,45,45,0.08)",
      }}
    >
      <div className="wrap">
        <h2 className="h2" style={{ margin: "0 0 32px" }}>
          Contatti
        </h2>
        <div className="grid-3">
          <div className="card">
            <div className="badge" style={{ marginBottom: 14 }}>
              Ufficio
            </div>
            <div style={{ fontSize: 15, fontWeight: 600 }}>
              Ufficio Centro Storico
            </div>
            <div style={{ fontSize: 14, color: "#5d6a7a", marginTop: 6 }}>
              Comune di Ragusa
            </div>
          </div>
          <div className="card">
            <div className="badge" style={{ marginBottom: 14 }}>
              PEC
            </div>
            <a
              href="mailto:protocollo@pec.comune.ragusa.it"
              style={{
                display: "block",
                fontSize: 15,
                fontWeight: 600,
                wordBreak: "break-all",
              }}
            >
              protocollo@pec.comune.ragusa.it
            </a>
            <div style={{ fontSize: 14, color: "#5d6a7a", marginTop: 6 }}>
              Unico canale per la domanda
            </div>
          </div>
          <div className="card">
            <div className="badge" style={{ marginBottom: 14 }}>
              RUP
            </div>
            {/* TODO: inserire il nominativo del RUP */}
            <div
              className="mono"
              style={{ fontSize: 14, fontWeight: 500, color: "#5d6a7a" }}
            >
              nominativo da inserire
            </div>
            <div style={{ fontSize: 14, color: "#5d6a7a", marginTop: 6 }}>
              Responsabile Unico del Procedimento
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
