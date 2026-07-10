import Navbar from "@/components/Navbar";
import HeroAlt2 from "@/components/alt2/HeroAlt2";
import FaqAlt2 from "@/components/alt2/FaqAlt2";
import AssistenteEmbed from "@/components/AssistenteEmbed";
import Footer from "@/components/Footer";

/**
 * Home ufficiale — layout secondo lo schizzo approvato:
 * hero 100vh (foto, nome, titolo del bando) → FAQ a schermate → chatbot esteso.
 */
export default function Home() {
  return (
    <>
      <Navbar alt />
      <main>
        <HeroAlt2 />
        <FaqAlt2 />
        <AssistenteEmbed esteso bgImage="/bg/bg-orizz-12.jpg" scuro />
      </main>
      <Footer alt />
    </>
  );
}
