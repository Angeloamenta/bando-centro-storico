import Image from "next/image";

type Props = {
  /** Variante per la home alternativa: solo le ancore esistenti in quella pagina */
  alt?: boolean;
};

export default function Footer({ alt = false }: Props) {
  return (
    <footer style={{ background: "#0f2547", color: "#c2d1e4" }}>
      <div
        style={{
          maxWidth: 1120,
          margin: "0 auto",
          padding: "52px 24px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 32,
          flexWrap: "wrap",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              background: "#ffffff",
              padding: "8px 12px",
              borderRadius: 2,
              display: "flex",
              alignItems: "center",
            }}
          >
            <Image
              src="/comune-ragusa.png"
              alt="Comune di Ragusa"
              width={56}
              height={56}
              style={{ height: 56, width: "auto", display: "block" }}
            />
          </div>
          <div style={{ fontSize: 13, lineHeight: 1.5 }}>
            Comune di Ragusa — Assessorato al Centro Storico
            <br />
            Bando ex L.R. 61/81
          </div>
        </div>
        <nav
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 22,
            fontSize: 14,
            fontWeight: 500,
          }}
        >
          {alt ? (
            <>
              <a href="#hero" className="footer-link">
                Il bando
              </a>
              <a href="#faq" className="footer-link">
                FAQ
              </a>
            </>
          ) : (
            <>
              <a href="#cose" className="footer-link">
                Il bando
              </a>
              <a href="#importi" className="footer-link">
                Importi
              </a>
              <a href="#faq" className="footer-link">
                FAQ
              </a>
              <a href="#contatti" className="footer-link">
                Contatti
              </a>
            </>
          )}
          <a
            href="#assistente"
            style={{
              textDecoration: "none",
              color: "#D66853",
              fontWeight: 600,
            }}
          >
            Chiedi all&apos;assistente
          </a>
        </nav>
      </div>
    </footer>
  );
}
