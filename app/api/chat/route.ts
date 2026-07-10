import { NextRequest, NextResponse } from "next/server";
import { systemPrompt } from "@/lib/bando-data";
import { complete, resolveProvider, ChatMessage } from "@/lib/ai";

export const runtime = "nodejs";
export const maxDuration = 30;

// --- Rate limit essenziale in-memory (per istanza serverless) ---
// Evita abusi banali dell'endpoint pubblico senza dipendenze esterne.
const WINDOW_MS = 60_000; // 1 minuto
const MAX_REQ_PER_WINDOW = 10;
const hits = new Map<string, { count: number; start: number }>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || now - entry.start > WINDOW_MS) {
    hits.set(ip, { count: 1, start: now });
    return false;
  }
  entry.count += 1;
  return entry.count > MAX_REQ_PER_WINDOW;
}

export async function POST(req: NextRequest) {
  if (!resolveProvider()) {
    return NextResponse.json(
      { error: "Nessuna API key configurata (OPENAI_API_KEY o ANTHROPIC_API_KEY)" },
      { status: 500 }
    );
  }

  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json(
      { error: "Troppe richieste, riprova tra qualche istante." },
      { status: 429 }
    );
  }

  let messages: ChatMessage[];
  try {
    const body = (await req.json()) as { messages?: unknown };
    if (!Array.isArray(body.messages) || body.messages.length === 0) {
      throw new Error("bad payload");
    }
    messages = body.messages
      .filter(
        (m: any) =>
          m &&
          (m.role === "user" || m.role === "assistant") &&
          typeof m.content === "string" &&
          m.content.trim().length > 0
      )
      // Limiti prudenziali: ultime 20 battute, max 2000 caratteri l'una
      .slice(-20)
      .map((m: any) => ({
        role: m.role,
        content: m.content.slice(0, 2000),
      }));
    if (messages.length === 0 || messages[messages.length - 1].role !== "user") {
      throw new Error("bad payload");
    }
  } catch {
    return NextResponse.json({ error: "Richiesta non valida" }, { status: 400 });
  }

  try {
    const reply = await complete(systemPrompt(), messages);
    return NextResponse.json({ reply });
  } catch (e) {
    console.error("Errore chiamata AI:", e);
    return NextResponse.json({ error: "Errore del servizio" }, { status: 502 });
  }
}
