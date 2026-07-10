import Image from "next/image";

type Props = {
  /** Variante per la home alternativa: solo le ancore esistenti in quella pagina */
  alt?: boolean;
};

export default function Navbar({ alt = false }: Props) {
  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        background: "rgba(246,244,243,0.82)",
        backdropFilter: "blur(14px)",
        WebkitBackdropFilter: "blur(14px)",
        borderBottom: "1px solid rgba(39,45,45,0.08)",
      }}
    >
      <div
        style={{
          maxWidth: 1120,
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 24,
          height: 64,
          padding: "0 24px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <Image
            src="/comune-ragusa.png"
            alt="Comune di Ragusa"
            width={42}
            height={42}
            style={{ height: 42, width: "auto", display: "block" }}
          />
          <div className="nav-ente">
            <div
              style={{ fontSize: 14, fontWeight: 700, letterSpacing: "-0.01em" }}
            >
              Comune di Ragusa
            </div>
            <div
              style={{
                fontSize: 11,
                color: "#5d6a7a",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
              }}
            >
              Assessorato al Centro Storico
            </div>
          </div>
        </div>
        <nav
          style={{
            display: "flex",
            alignItems: "center",
            gap: 22,
            fontSize: 14,
            fontWeight: 500,
          }}
        >
          {alt ? (
            <>
              <a href="#hero" className="nav-link nav-links-desktop">
                Il bando
              </a>
              <a href="#faq" className="nav-link nav-links-desktop">
                FAQ
              </a>
            </>
          ) : (
            <>
              <a href="#cose" className="nav-link nav-links-desktop">
                Il bando
              </a>
              <a href="#importi" className="nav-link nav-links-desktop">
                Importi
              </a>
              <a href="#faq" className="nav-link nav-links-desktop">
                FAQ
              </a>
              <a href="#contatti" className="nav-link nav-links-desktop">
                Contatti
              </a>
            </>
          )}
          <a href="#assistente" className="nav-cta-ref">
            <span className="nav-cta-circle">
              <svg
                width="13"
                height="13"
                viewBox="0 0 14 14"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden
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
            <span className="nav-cta-pill">
              <span className="nav-cta-text-full">
                Chiedi all&apos;assistente
              </span>
              <span className="nav-cta-text-short">Assistente AI</span>
            </span>
          </a>
        </nav>
      </div>
    </header>
  );
}
