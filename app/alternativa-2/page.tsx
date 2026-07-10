import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import HeroAlt2 from "@/components/alt2/HeroAlt2";
import FaqAlt2 from "@/components/alt2/FaqAlt2";
import AssistenteIframe2 from "@/components/alt2/AssistenteIframe2";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Bando Centro Storico — Comune di Ragusa (alternativa 2)",
};

/**
 * Copia di lavoro di /alternativa: qui si sperimenta,
 * /alternativa resta congelata come riferimento.
 */
export default function HomeAlternativa2() {
  return (
    <>
      <Navbar alt />
      <main>
        <HeroAlt2 />
        <FaqAlt2 />
        {/* Chatbot interno nascosto per test: <Assistente esteso bgImage="/bg/bg-orizz-12.jpg" scuro /> */}
        <AssistenteIframe2 />
      </main>
      <Footer alt />
    </>
  );
}
