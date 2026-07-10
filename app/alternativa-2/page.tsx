import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import {
  CosE,
  Requisiti,
  Importi,
  ComeFareDomanda,
  Tempistiche,
  Documenti,
  Contatti,
} from "@/components/Sections";
import Faq from "@/components/Faq";
import AssistenteEmbed from "@/components/AssistenteEmbed";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Bando Centro Storico — Comune di Ragusa (alternativa 2)",
};

/**
 * Ex home "classica" (design completo con tutte le sezioni informative),
 * parcheggiata qui dopo lo scambio con la home ufficiale.
 */
export default function HomeAlternativa2() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <CosE />
        <Requisiti />
        <Importi />
        <ComeFareDomanda />
        <Tempistiche />
        <Faq />
        <AssistenteEmbed esteso bgImage="/bg/bg-orizz-12.jpg" scuro />
        <Documenti />
        <Contatti />
      </main>
      <Footer />
    </>
  );
}
