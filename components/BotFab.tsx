"use client";

import { useEffect, useState } from "react";

/**
 * Bollino fisso in basso a destra: àncora all'assistente del bando.
 * Compare solo dopo un minimo di scroll (mezza schermata), per non
 * galleggiare in mezzo all'hero. Icona SVG a tema: fumetto + asterisco.
 */
export default function BotFab() {
  const [visibile, setVisibile] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisibile(window.scrollY > window.innerHeight * 0.5);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href="#assistente"
      className={visibile ? "bot-fab bot-fab-visibile" : "bot-fab"}
      aria-label="Vai all'assistente del bando"
      aria-hidden={!visibile}
      tabIndex={visibile ? 0 : -1}
    >
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden
      >
        <path
          d="M12 3.5c-4.7 0-8.5 3.1-8.5 7 0 2.2 1.2 4.1 3.1 5.4v3.6l3.6-2.1c.6.1 1.2.2 1.8.2 4.7 0 8.5-3.1 8.5-7s-3.8-7.1-8.5-7.1z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M12 7.6v5.8M9.5 9l5 3M14.5 9l-5 3"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    </a>
  );
}
