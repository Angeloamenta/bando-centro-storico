import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import HeroAlt from "@/components/HeroAlt";
import Faq from "@/components/Faq";
import AssistenteEmbed from "@/components/AssistenteEmbed";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Bando Centro Storico — Comune di Ragusa (versione alternativa)",
};

/**
 * Home alternativa fedele allo schizzo ricevuto — tre blocchi da ~1 viewport:
 * 1) foto grande di Giovanni + 2) nome e titolo + 3) titolo del bando  → hero
 * 4) FAQ (accordion)
 * 5) chatbot esteso
 * Nessuna sezione intermedia: le info di dettaglio vivono nelle FAQ e nel bot.
 */
export default function HomeAlternativa() {
  return (
    <>
      <Navbar alt />
      <main>
        <HeroAlt />
        <Faq schermate />
        <AssistenteEmbed esteso />
      </main>
      <Footer alt />
    </>
  );
}
