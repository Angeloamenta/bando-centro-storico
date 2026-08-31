/**
 * Sezione "Assistente del bando".
 * Desktop: riquadro chat nel wrap, su sfondo bg-orizz-12 con velo indigo.
 * Mobile: il bot È la sezione — iframe a schermo pieno, senza container
 * né sfondo (regole in globals.css, classi assist-*).
 * Titolo/intro/disclaimer vivono dentro il bot; qui h2 sr-only + ancora.
 */
export default function AssistenteEmbed() {
  return (
    <section id="assistente" className="assist-section">
      <div className="wrap-narrow assist-wrap">
        <h2 className="sr-only">Assistente del bando</h2>
        <iframe
          src="https://chatbando-production.up.railway.app/"
          title="Assistente del Bando Centro Storico"
          className="assist-iframe"
        />
      </div>
    </section>
  );
}
