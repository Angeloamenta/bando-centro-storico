import { CSSProperties } from "react";

type Props = {
  /** Variante "estesa": la sezione occupa ~1 viewport */
  esteso?: boolean;
  /** Immagine di sfondo opzionale (es. "/bg/bg-orizz-12.jpg"), con overlay indigo */
  bgImage?: string;
  /** Sfondo scuro: testi di sezione in bianco */
  scuro?: boolean;
};

/**
 * Sezione "Assistente del bando" con il chatbot esterno incorporato via iframe
 * (servizio ospitato su Railway, sviluppato separatamente).
 */
export default function AssistenteEmbed({
  esteso = false,
  bgImage,
  scuro = false,
}: Props) {
  const shadow: CSSProperties = scuro
    ? { textShadow: "0 1px 10px rgba(15,37,71,0.7)" }
    : {};

  return (
    <section
      id="assistente"
      style={{
        background: bgImage
          ? `linear-gradient(rgba(15,37,71,0.5), rgba(15,37,71,0.5)), #F6F4F3 url('${bgImage}') center / cover no-repeat`
          : "transparent",
        borderTop: "1px solid rgba(39,45,45,0.08)",
        ...(esteso && {
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
        }),
      }}
    >
      <div className="wrap-narrow" style={{ width: "100%" }}>
        <h2
          className="h2"
          style={{
            margin: "0 0 14px",
            ...(scuro && { color: "#ffffff" }),
            ...shadow,
          }}
        >
          Assistente del bando
        </h2>
        <p
          style={{
            fontSize: 16,
            color: scuro ? "#ffffff" : "#5d6a7a",
            margin: "0 0 24px",
            ...shadow,
          }}
        >
          Un assistente informativo neutro: risponde su ammissibilità, importi,
          documenti e tempistiche in base al Regolamento e alle FAQ.
        </p>
        <iframe
          src="https://chatbando-production.up.railway.app/"
          title="Assistente del Bando Centro Storico"
          style={{ width: "100%", height: 600, border: 0, borderRadius: 14 }}
        />
        <p
          style={{
            fontSize: 12.5,
            lineHeight: 1.55,
            color: scuro ? "rgba(255,255,255,0.88)" : "#8a8577",
            margin: "14px 0 0",
            ...shadow,
          }}
        >
          Le informazioni fornite hanno valore orientativo. Fanno fede
          esclusivamente il Regolamento comunale, l&apos;Avviso Pubblico e le
          indicazioni dell&apos;Ufficio Centro Storico / RUP.
        </p>
      </div>
    </section>
  );
}
