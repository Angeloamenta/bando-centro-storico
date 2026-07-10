# Bando Centro Storico — Comune di Ragusa

Landing page per il Bando Centro Storico (contributi L.R. 61/81 per il recupero dell'edilizia abitativa nel centro storico di Ragusa).

Stack: **Next.js 14 (App Router)** + React 18 + TypeScript, **export statico** (`output: "export"`). Nessuna libreria UI: CSS semplice (`app/globals.css`) e stili inline. L'assistente del bando è un chatbot esterno incorporato via iframe (servizio separato su Railway) — questo sito non richiede API key né backend.

## Sviluppo in locale

```bash
npm install
npm run dev
```

Apri http://localhost:3000.

## Build e deploy su server statico

```bash
npm run build
```

La build genera la cartella **`out/`**: caricala così com'è sul server (Apache, nginx, hosting statico qualsiasi). Non serve Node sul server. `trailingSlash` è attivo, quindi le rotte funzionano come cartelle (`/alternativa/index.html`).

In alternativa il progetto si deploya su Vercel/Netlify importando il repository (framework autorilevato).

## Pagine

- `/` — home ufficiale: hero a schermata intera (foto assessore, nome, titolo del bando), FAQ a schermate per categoria, assistente esteso
- `/alternativa` — prima variante del layout da schizzo (reference)
- `/alternativa-2` — design "classico" completo con tutte le sezioni informative

## Struttura

```
app/
  layout.tsx          # font (Manrope + IBM Plex Mono via next/font), metadata
  globals.css         # base, griglie, hover, breakpoint, classi a2-* della home
  page.tsx            # home (layout da schizzo)
  alternativa/        # variante reference
  alternativa-2/      # design classico completo
components/           # Navbar, Footer, AssessorePhoto, AssistenteEmbed, Faq,
                      # Hero, HeroAlt, Sections + alt2/ (HeroAlt2, FaqAlt2)
lib/bando-data.ts     # testi: requisiti, step, timeline, FAQ
public/               # logo, foto assessore, pattern, bg/ (sfondi), icone/, documenti/
```

## Chatbot

L'iframe in `components/AssistenteEmbed.tsx` punta al servizio esterno
(`https://chatbando-production.up.railway.app/`). Per cambiarne l'URL basta
modificare quel file. Il vecchio chatbot interno (API route Next + OpenAI/Anthropic,
con knowledge base dal Regolamento comunale) è stato rimosso: è recuperabile
dalla cronologia git (commit `7a787c2` e precedenti) se dovesse servire di nuovo.

## Da completare prima della pubblicazione

- **Link "da inserire"**: Modulistica del Comune in `components/Sections.tsx` (marcato `TODO`), nominativo RUP nella sezione Contatti.
- **Avviso Pubblico**: card "In arrivo" da collegare alla pubblicazione.
