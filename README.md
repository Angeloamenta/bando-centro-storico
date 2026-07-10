# Bando Centro Storico — Comune di Ragusa

Landing page per il Bando Centro Storico (contributi L.R. 61/81 per il recupero dell'edilizia abitativa), con assistente informativo AI (OpenAI/ChatGPT o Anthropic/Claude, a scelta).

Stack: **Next.js 14 (App Router)** + React 18 + TypeScript. Nessuna libreria UI: CSS semplice (`app/globals.css`) e stili inline, fedeli al design originale.

## Avvio in locale

```bash
npm install
cp .env.example .env.local   # poi inserisci UNA API key (vedi sotto)
npm run dev
```

Apri http://localhost:3000.

## Configurazione `.env.local`

Basta **una** chiave: il provider viene rilevato automaticamente.

```
# OpenAI / ChatGPT (default se presente) — https://platform.openai.com/api-keys
OPENAI_API_KEY=sk-...

# oppure Anthropic / Claude — https://console.anthropic.com/settings/keys
ANTHROPIC_API_KEY=sk-ant-...
```

Opzionali: `AI_PROVIDER=openai|anthropic` (forza il provider se hai entrambe le chiavi), `AI_MODEL=` (override del modello; default `gpt-4o` per OpenAI, `claude-sonnet-4-5` per Anthropic).

Le chiavi sono lette **solo lato server** (`app/api/chat/route.ts` → `lib/ai.ts`) e mai esposte al client. Senza chiave la pagina funziona comunque: il chatbot risponde con il messaggio di errore e rimanda alla PEC. L'endpoint ha un rate limit di 10 richieste/minuto per IP.

## Deploy su Vercel

1. Push del progetto su un repository Git (GitHub/GitLab/Bitbucket).
2. Su [vercel.com](https://vercel.com) → **Add New Project** → importa il repository (framework rilevato automaticamente: Next.js).
3. In **Settings → Environment Variables** aggiungi `OPENAI_API_KEY` (o `ANTHROPIC_API_KEY`).
4. Deploy. Fatto.

## Struttura

```
app/
  layout.tsx        # font (Manrope + IBM Plex Mono via next/font), metadata
  globals.css       # base, griglie, hover, breakpoint mobile
  page.tsx          # composizione delle sezioni
  api/chat/route.ts # endpoint del chatbot (validazione, rate limit)
components/         # Navbar, Hero, Sections, Faq, Assistente, Footer, AssessorePhoto
lib/ai.ts           # adapter provider AI (OpenAI o Anthropic, scelto via env)
lib/bando-data.ts   # testi: requisiti, step, timeline, FAQ + system prompt
public/             # comune-ragusa.png, map-pattern.svg (+ assessore.jpg, vedi sotto)
```

## Da completare prima della pubblicazione

- **Foto assessore**: aggiungi `public/assessore.jpg` (quadrata, ≥264×264 px). Se manca, viene mostrato un placeholder circolare.
- **Link "da inserire"**: Regolamento comunale (PDF) e Modulistica in `components/Sections.tsx` (`href="#"`, marcati `TODO`), nominativo RUP nella sezione Contatti.
