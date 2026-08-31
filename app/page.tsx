/**
 * La pagina della campagna vive su /l-assessore-risponde.
 * La root reindirizza subito lì (script inline, funziona in statico);
 * il link è il fallback senza JavaScript.
 */
export default function Home() {
  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: 'window.location.replace("/l-assessore-risponde/");',
        }}
      />
      <main
        style={{
          minHeight: "60vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 15,
        }}
      >
        <p>
          <a href="/l-assessore-risponde/">
            Vai a &laquo;L&apos;Assessore Risponde&raquo; — Bando Centro
            Storico
          </a>
        </p>
      </main>
    </>
  );
}
