// Adapter multi-provider: OpenAI (default) o Anthropic.
// Il provider si sceglie SOLO dall'env, il resto del codice non cambia.
//
//   AI_PROVIDER=openai|anthropic   (opzionale: se assente, dedotto dalla chiave presente)
//   OPENAI_API_KEY=...             (per OpenAI / ChatGPT)
//   ANTHROPIC_API_KEY=...          (per Anthropic / Claude)
//   AI_MODEL=...                   (opzionale: override del modello di default)

import Anthropic from "@anthropic-ai/sdk";
import OpenAI from "openai";

export type ChatMessage = { role: "user" | "assistant"; content: string };

type Provider = "openai" | "anthropic";

const DEFAULT_MODEL: Record<Provider, string> = {
  openai: "gpt-4o",
  anthropic: "claude-sonnet-4-5",
};

export function resolveProvider(): Provider | null {
  const explicit = process.env.AI_PROVIDER?.toLowerCase();
  if (explicit === "openai" || explicit === "anthropic") return explicit;
  if (process.env.OPENAI_API_KEY) return "openai";
  if (process.env.ANTHROPIC_API_KEY) return "anthropic";
  return null;
}

/**
 * Invia system prompt + intera cronologia della conversazione al provider
 * configurato e restituisce il testo della risposta.
 */
export async function complete(
  system: string,
  messages: ChatMessage[]
): Promise<string> {
  const provider = resolveProvider();
  if (!provider) {
    throw new Error(
      "Nessuna API key configurata: imposta OPENAI_API_KEY o ANTHROPIC_API_KEY"
    );
  }

  const model = process.env.AI_MODEL || DEFAULT_MODEL[provider];

  if (provider === "openai") {
    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const response = await openai.chat.completions.create({
      model,
      max_completion_tokens: 400,
      messages: [{ role: "system", content: system }, ...messages],
    });
    const reply = response.choices[0]?.message?.content ?? "";
    if (!reply) throw new Error("Risposta vuota da OpenAI");
    return reply;
  }

  const anthropic = new Anthropic({
    apiKey: process.env.ANTHROPIC_API_KEY,
  });
  const response = await anthropic.messages.create({
    model,
    max_tokens: 400,
    system,
    messages,
  });
  const reply = response.content.find((b) => b.type === "text")?.text ?? "";
  if (!reply) throw new Error("Risposta vuota da Anthropic");
  return reply;
}
