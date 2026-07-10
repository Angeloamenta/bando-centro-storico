/**
 * Variante di prova per /alternativa-2: al posto del chatbot interno
 * (componente Assistente, temporaneamente nascosto) incorpora via iframe
 * il chatbot esterno sviluppato separatamente e ospitato su Railway.
 * Stessa sezione: sfondo blu (bg-orizz-12) + overlay indigo, testi chiari.
 */
export default function AssistenteIframe2() {
  return (
    <section
      id="assistente"
      style={{
        background:
          "linear-gradient(rgba(15,37,71,0.5), rgba(15,37,71,0.5)), #F6F4F3 url('/bg/bg-orizz-12.jpg') center / cover no-repeat",
        borderTop: "1px solid rgba(39,45,45,0.08)",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
      }}
    >
      <div className="wrap-narrow" style={{ width: "100%" }}>
        <h2
          className="h2"
          style={{
            margin: "0 0 14px",
            color: "#ffffff",
            textShadow: "0 1px 12px rgba(15,37,71,0.7)",
          }}
        >
          Assistente del bando
        </h2>
        <p
          style={{
            fontSize: 16,
            color: "#ffffff",
            margin: "0 0 24px",
            textShadow: "0 1px 10px rgba(15,37,71,0.7)",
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
            color: "rgba(255,255,255,0.88)",
            margin: "14px 0 0",
            textShadow: "0 1px 10px rgba(15,37,71,0.7)",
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
