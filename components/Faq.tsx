"use client";

import { useState } from "react";
import { faqData } from "@/lib/bando-data";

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

type Props = {
  /** Variante per la home alternativa: una schermata (~100vh) per categoria, testi più grandi */
  schermate?: boolean;
};

// Slug delle categorie per le ancore (#faq-ammissibilita, ecc.)
const slugs = [
  "ammissibilita",
  "importi-e-lavori",
  "domanda-e-documenti",
  "graduatoria-e-iter",
];

const anchorArrowDown = (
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
      d="M7 2v9.5M3.5 8 7 11.5 10.5 8"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default function Faq({ schermate = false }: Props) {
  // Un solo elemento aperto alla volta
  const [openId, setOpenId] = useState<string | null>(null);

  const renderItems = (gi: number) =>
    faqData[gi].items.map((f, fi) => {
      const id = `${gi}-${fi}`;
      const open = openId === id;
      return (
        <div
          key={id}
          style={{ borderBottom: "1px solid #e6e8ee", overflow: "hidden" }}
        >
          <button
            className={schermate ? "faq-btn faq-btn-xl" : "faq-btn"}
            onClick={() => setOpenId(open ? null : id)}
            aria-expanded={open}
          >
            <span>{f.q}</span>
            <span
              style={{
                display: "inline-flex",
                width: schermate ? 30 : 26,
                height: schermate ? 30 : 26,
                borderRadius: "50%",
                border: "1px solid #D66853",
                color: "#D66853",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 15,
                flexShrink: 0,
              }}
            >
              {open ? "−" : "+"}
            </span>
          </button>
          {open && (
            <div
              style={{
                padding: "0 44px 22px 4px",
                fontSize: schermate ? 17 : 15,
                lineHeight: 1.65,
                color: "#33445c",
              }}
            >
              {f.a}
            </div>
          )}
        </div>
      );
    });

  const notFound = (
    <p style={{ fontSize: 14, color: "#5d6a7a", margin: "24px 0 0" }}>
      Non hai trovato risposta?{" "}
      <a
        href="#assistente"
        style={{
          fontWeight: 600,
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
          textDecoration: "none",
        }}
      >
        Chiedi all&apos;assistente del bando {arrowPill}
      </a>
    </p>
  );

  if (schermate) {
    return (
      <section id="faq" style={{ background: "#F6F4F3" }}>
        {faqData.map((g, gi) => (
          <div key={g.title} className="faq-screen">
            <div className="wrap-narrow" style={{ width: "100%" }}>
              {gi === 0 && (
                <>
                  <h2 className="h2" style={{ margin: "0 0 14px" }}>
                    Domande frequenti
                  </h2>
                  <p
                    style={{
                      fontSize: 16,
                      color: "#5d6a7a",
                      margin: "0 0 40px",
                    }}
                  >
                    Le risposte ai dubbi più comuni, raggruppate per tema.
                  </p>
                </>
              )}
              <div
                className="mono"
                style={{
                  fontSize: 12,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: "#D66853",
                  fontWeight: 500,
                  marginBottom: 10,
                }}
              >
                0{gi + 1} / 0{faqData.length}
              </div>
              <h3
                style={{
                  fontFamily: "var(--font-manrope), sans-serif",
                  fontSize: 38,
                  fontWeight: 400,
                  letterSpacing: "-0.03em",
                  lineHeight: 1.05,
                  margin: "0 0 28px",
                  display: "inline-block",
                  background: "#276FBF",
                  color: "#ffffff",
                  padding: "8px 18px",
                  borderRadius: 2,
                }}
              >
                {g.title}
              </h3>
              {renderItems(gi)}
              {gi === faqData.length - 1 && notFound}
            </div>
          </div>
        ))}
      </section>
    );
  }

  return (
    <section id="faq" className="faq-classic-bg">
      <div className="wrap-narrow">
        <h2 className="h2" style={{ margin: "0 0 14px" }}>
          Domande frequenti
        </h2>
        <p style={{ fontSize: 16, color: "#5d6a7a", margin: "0 0 20px" }}>
          Le risposte ai dubbi più comuni, raggruppate per tema.
        </p>
        <nav className="a2-faq-anchors" aria-label="Categorie FAQ">
          {faqData.map((cat, ci) => (
            <a
              key={cat.title}
              href={`#faq-${slugs[ci]}`}
              className="a2-faq-anchor"
            >
              <span className="a2-faq-anchor-circle">{anchorArrowDown}</span>
              <span className="a2-faq-anchor-pill">{cat.title}</span>
            </a>
          ))}
        </nav>
        {faqData.map((g, gi) => (
          <div
            key={g.title}
            id={`faq-${slugs[gi]}`}
            style={{ marginBottom: 40, scrollMarginTop: 80 }}
          >
            <div className="badge" style={{ marginBottom: 6 }}>
              {g.title}
            </div>
            {renderItems(gi)}
          </div>
        ))}
        {notFound}
      </div>
    </section>
  );
}
