"use client";

import { useEffect, useRef, useState, CSSProperties } from "react";

type Msg = { role: "user" | "assistant"; text: string };

const WELCOME: Msg = {
  role: "assistant",
  text: "Buongiorno. Sono l'assistente informativo del Bando Centro Storico. Posso aiutarla su ammissibilità, importi, documenti e tempistiche.",
};

const ERROR_MSG =
  "Si è verificato un problema tecnico. Riprova, oppure scrivi all'Ufficio Centro Storico: protocollo@pec.comune.ragusa.it";

function bubbleStyle(role: "user" | "assistant"): CSSProperties {
  return role === "user"
    ? {
        alignSelf: "flex-end",
        background: "#183059",
        color: "#ffffff",
        borderRadius: "2px",
        padding: "10px 14px",
        fontSize: 14.5,
        lineHeight: 1.55,
        maxWidth: "78%",
        whiteSpace: "pre-wrap",
      }
    : {
        alignSelf: "flex-start",
        background: "#eef1f6",
        color: "#272D2D",
        borderRadius: "2px",
        padding: "10px 14px",
        fontSize: 14.5,
        lineHeight: 1.55,
        maxWidth: "78%",
        whiteSpace: "pre-wrap",
      };
}

type Props = {
  /** Variante "estesa": la sezione occupa ~1 viewport e la chat è molto più alta */
  esteso?: boolean;
  /** Immagine di sfondo opzionale per la sezione (es. "/bg/bg-orizz-5.jpg") */
  bgImage?: string;
  /** Sfondo scuro: testi di sezione in chiaro (titolo copper, paragrafi chiari) */
  scuro?: boolean;
};

export default function Assistente({
  esteso = false,
  bgImage,
  scuro = false,
}: Props) {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [thinking, setThinking] = useState(false);
  const chatRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll a ogni nuovo messaggio / indicatore
  useEffect(() => {
    const el = chatRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, thinking]);

  async function send() {
    const input = inputRef.current;
    const text = input ? input.value.trim() : "";
    if (!text || thinking) return;
    if (input) input.value = "";

    const history: Msg[] = [...messages, { role: "user", text }];
    setMessages(history);
    setThinking(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: history.map((m) => ({ role: m.role, content: m.text })),
        }),
      });
      if (!res.ok) throw new Error("API error");
      const data = (await res.json()) as { reply?: string };
      if (!data.reply) throw new Error("Empty reply");
      setMessages([...history, { role: "assistant", text: data.reply }]);
    } catch {
      setMessages([...history, { role: "assistant", text: ERROR_MSG }]);
    } finally {
      setThinking(false);
    }
  }

  const allMsgs = [WELCOME, ...messages];

  return (
    <section
      id="assistente"
      style={{
        background: bgImage
          ? `linear-gradient(rgba(15,37,71,0.5), rgba(15,37,71,0.5)), #F6F4F3 url('${bgImage}') center / cover no-repeat`
          : "transparent",
        borderTop: "1px solid rgba(39,45,45,0.08)",
        ...(esteso && {
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
        }),
      }}
    >
      <div className="wrap-narrow" style={esteso ? { width: "100%" } : undefined}>
        <h2
          className="h2"
          style={{
            margin: "0 0 14px",
            ...(scuro && {
              color: "#ffffff",
              textShadow: "0 1px 12px rgba(15,37,71,0.7)",
            }),
          }}
        >
          Assistente del bando
        </h2>
        <p
          style={{
            fontSize: 16,
            color: scuro ? "#ffffff" : "#5d6a7a",
            margin: "0 0 24px",
            ...(scuro && { textShadow: "0 1px 10px rgba(15,37,71,0.7)" }),
          }}
        >
          Un assistente informativo neutro: risponde su ammissibilità, importi,
          documenti e tempistiche in base al Regolamento e alle FAQ.
        </p>
        <div
          style={{
            background: "#ffffff",
            border: "1px solid rgba(39,45,45,0.16)",
            borderRadius: 2,
            overflow: "hidden",
          }}
        >
          <div
            ref={chatRef}
            style={{
              height: esteso ? "min(56vh, 640px)" : 340,
              overflowY: "auto",
              padding: 20,
              display: "flex",
              flexDirection: "column",
              gap: 12,
            }}
          >
            {allMsgs.map((m, i) => (
              <div key={i} style={bubbleStyle(m.role)}>
                {m.text}
              </div>
            ))}
            {thinking && (
              <div
                style={{
                  alignSelf: "flex-start",
                  background: "#eef1f6",
                  borderRadius: "2px 10px 10px 2px",
                  padding: "10px 14px",
                  fontSize: 14,
                  color: "#5d6a7a",
                }}
              >
                Sto consultando il regolamento…
              </div>
            )}
          </div>
          <div
            style={{
              display: "flex",
              gap: 10,
              padding: 14,
              borderTop: "1px solid rgba(39,45,45,0.08)",
              background: "#fafbfc",
            }}
          >
            <input
              ref={inputRef}
              className="chat-input"
              onKeyDown={(e) => {
                if (e.key === "Enter") send();
              }}
              placeholder="Es. Ho solo un preliminare d'acquisto, posso partecipare?"
            />
            <button className="chat-send" onClick={send}>
              Invia
            </button>
          </div>
        </div>
        <p
          style={{
            fontSize: 12.5,
            lineHeight: 1.55,
            color: scuro ? "rgba(255,255,255,0.88)" : "#8a8577",
            margin: "14px 0 0",
            ...(scuro && { textShadow: "0 1px 10px rgba(15,37,71,0.7)" }),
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
