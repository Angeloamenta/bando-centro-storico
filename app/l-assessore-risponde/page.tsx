import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import HeroAlt2 from "@/components/alt2/HeroAlt2";
import FaqAlt2 from "@/components/alt2/FaqAlt2";
import AssistenteEmbed from "@/components/AssistenteEmbed";
import BotFab from "@/components/BotFab";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "L'Assessore Risponde — Bando Centro Storico | Comune di Ragusa",
  description:
    "Contributi L.R. 61/81 per il recupero dell'edilizia abitativa nel centro storico di Ragusa. Fino a 35.000 € per ristrutturare la tua casa nel cuore della città.",
};

/**
 * Pagina ufficiale della campagna — slug: /l-assessore-risponde
 * Layout secondo lo schizzo approvato: hero 100vh (foto, nome, titolo
 * del bando) → FAQ a schermate → chatbot esteso.
 */
export default function LAssessoreRisponde() {
  return (
    <>
      <Navbar alt />
      <main>
        <HeroAlt2 />
        <FaqAlt2 />
        <AssistenteEmbed />
      </main>
      <Footer alt />
      <BotFab />
    </>
  );
}
