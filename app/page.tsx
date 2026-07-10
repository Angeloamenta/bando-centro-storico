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
import Assistente from "@/components/Assistente";
import Footer from "@/components/Footer";

export default function Home() {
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
        <Assistente />
        <Documenti />
        <Contatti />
      </main>
      <Footer />
    </>
  );
}
