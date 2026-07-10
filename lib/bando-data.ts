// Dati del bando — testi identici alla pagina originale.

export type FaqItem = { q: string; a: string };
export type FaqGroup = { title: string; items: FaqItem[] };

export const faqData: FaqGroup[] = [
  {
    title: "Ammissibilità",
    items: [
      {
        q: "Chi può fare domanda?",
        a: "Maggiorenni proprietari dell'immobile o con preliminare d'acquisto, con obbligo di residenza per 5 anni.",
      },
      {
        q: "Che tipo di immobile rientra?",
        a: "Solo immobili a destinazione esclusivamente residenziale dentro il perimetro L.R. 61/81 (Settori 1–6).",
      },
      {
        q: "Ho solo un preliminare d'acquisto, va bene?",
        a: "Sì, con impegno ad acquistare entro 90 giorni dalla pubblicazione delle graduatorie.",
      },
      {
        q: "Ho già ricevuto un contributo in passato.",
        a: "Ammesso se l'intervento è diverso, o se sono trascorsi 12 anni (interni) / 18 anni (prospetti-coperture) dalla fine lavori.",
      },
    ],
  },
  {
    title: "Importi e lavori",
    items: [
      {
        q: "Quanto copre il contributo?",
        a: "Fino al 30% della spesa documentata.",
      },
      {
        q: "Qual è il tetto massimo?",
        a: "Interni: 35.000 €. Prospetti/coperture: 20.000 € (base/palazzetto/moderna) o 25.000 € (palazzo). Al netto IVA.",
      },
      {
        q: "Posso chiedere sia interni sia facciata?",
        a: "Sì, con due domande separate per lo stesso immobile.",
      },
    ],
  },
  {
    title: "Domanda e documenti",
    items: [
      {
        q: "Come si presenta la domanda?",
        a: "Solo in digitale, via PEC a protocollo@pec.comune.ragusa.it, con i moduli del Comune.",
      },
      {
        q: "Quando scade?",
        a: "La scadenza sarà fissata da un Avviso Pubblico ancora da pubblicare. Conviene preparare i documenti fin da ora.",
      },
      {
        q: "Che documenti servono?",
        a: "Elaborati a firma di tecnico abilitato: tavole PPE, stato di fatto e progetto, foto, relazione tecnica, computo metrico, titolo di proprietà, documenti d'identità.",
      },
    ],
  },
  {
    title: "Graduatoria e iter",
    items: [
      {
        q: "Come si forma la graduatoria?",
        a: "Per punteggi (tipologia, intervento, efficienza energetica, residenza, ecc.); a parità vince chi protocolla prima.",
      },
      {
        q: "Cosa succede se sono ammesso?",
        a: "Permesso di Costruire entro 90 giorni, inizio lavori entro un anno, possibile anticipo del 30%.",
      },
      {
        q: "Posso vendere l'immobile dopo?",
        a: "No per 5 anni dalla fine lavori (salvo nulla osta per necessità documentate).",
      },
    ],
  },
];

// Sintesi fedele del Regolamento comunale approvato il 04/08/2025 (rettificato),
// usata come knowledge base aggiuntiva dell'assistente.
export const regolamentoKB = `SINTESI DEL REGOLAMENTO COMUNALE (approvato 04/08/2025, rettificato):

FINALITÀ: valorizzare il patrimonio edilizio residenziale del centro storico, ridurre degrado e spopolamento, con agevolazioni ai privati per il recupero di immobili a destinazione esclusivamente residenziale nel centro storico.

ART. 1 — PERIMETRO E DOTAZIONE: immobili dentro il perimetro L.R. 61/81, Settori 1–6, come da Studio di Dettaglio del Centro Storico (Delibera C.C. n. 8 del 26/01/2021, adeguamento del PPE). La dotazione è stanziata per annualità dal Consiglio Comunale sul Piano Spesa L.R. 61/81. Se le istanze ammesse superano la dotazione, ripartizione 50% interni / 50% prospetti-coperture. Il contributo non può superare i massimali dei Decreti Regionali su recupero primario e secondario.

ART. 2 — INTERNI: contributo in conto capitale fino al 30% dei costi documentati, massimo 35.000 € al netto IVA.

ART. 3 — PROSPETTI E/O COPERTURE: fino al 30% dei costi documentati; tetto 20.000 € per tipologie TA/TB/TC (edilizia di base), TD (palazzetto), TG (residenziale moderna); tetto 25.000 € per tipologia TE (palazzo). Al netto IVA.

ART. 4 — DUE GRADUATORIE DISTINTE (interni; prospetti-coperture). Istruttoria e redazione graduatorie da parte dell'Ufficio Centro Storico entro 60 giorni dal termine di presentazione delle domande.

ART. 5 — REQUISITI: maggiore età; proprietà dell'immobile o preliminare d'acquisto con impegno ad acquistare entro 90 giorni dalla pubblicazione delle graduatorie; richiedere la residenza nell'immobile e mantenerla per almeno 5 anni dal certificato finale di conformità dei lavori. Ammesse richieste separate (stessa ditta, stesso immobile) per interni e prospetti. Chi ha già avuto contributi è ammesso se l'intervento è diverso, oppure dopo 12 anni (interni) / 18 anni (prospetti-coperture) dalla comunicazione di fine lavori. Per i prospetti l'intervento deve riguardare l'INTERA unità edilizia; con più proprietari serve dichiarazione di consenso firmata da tutti i comproprietari, e la facciata va completata in ogni sua parte pena decadenza. L'erogazione richiede titolo di proprietà definitivo e residenza nell'immobile.

ART. 6 — DOMANDA: solo in formato digitale via PEC a protocollo@pec.comune.ragusa.it, entro la data fissata dall'Avviso Pubblico; fa fede la data di presentazione al protocollo. Moduli su www.comune.ragusa.it o presso l'Assessorato al Centro Storico. Graduatorie provvisorie pubblicate sul sito istituzionale; ricorso entro 30 giorni; la pubblicazione vale come notifica. Gli ammessi devono presentare il Permesso di Costruire entro 90 giorni (termine perentorio, pena decadenza; non ammessi altri titoli edilizi). Inizio lavori entro 1 anno dal rilascio del PdC, con richiesta di sopralluogo per il verbale di stato di fatto, pena decadenza; NON sono ammesse proroghe all'inizio dei lavori. A parità di punteggio prevale la domanda protocollata prima. Variazioni di recapito vanno comunicate tempestivamente pena decadenza.

ART. 7 — RICORSI: al Sindaco entro 30 giorni dalla pubblicazione della graduatoria; pronuncia e graduatoria definitiva entro i successivi 30 giorni.

ART. 8 — DOCUMENTI DOMANDA INTERNI (a firma di tecnico abilitato): individuazione nelle tavole PPE e Studio di Dettaglio; tavole stato di fatto, progetto e comparativi; foto; relazione tecnica; computo metrico su prezzario regionale vigente; titolo di proprietà o preliminare (mediatore immobiliare o atto notarile); documenti d'identità di richiedente e tecnico; eventuale documentazione per i punteggi (APE, certificato di inabitabilità/inagibilità, autocertificazione nucleo familiare, ecc.).

ART. 9 — PUNTEGGI INTERNI: tipologia edilizia: TA/TB/TC 4 punti, TD 3, TE 2, TG 1. Tipologia intervento (una sola): manutenzione ordinaria 1, straordinaria 2, ristrutturazione parziale 3, ristrutturazione totale 4, restauro e risanamento conservativo 5. Efficientamento energetico con APE pre e post: fino a 2 punti (0,50 per salto di classe). Certificato di inabitabilità ASP o inagibilità Genio Civile antecedente all'istanza: 2 punti. Residenti/preliminare che trasferiscono la residenza: nucleo con più persone 2, under 40 1; inoltre nucleo con più persone 3, under 40 2, pensionati disabili 1 (cumulabile se si hanno entrambi i requisiti). La graduatoria vale 2 anni dalla pubblicazione.

ART. 10 — PER IL PERMESSO DI COSTRUIRE (interni): domanda solo sulla piattaforma SUE del Comune, a firma di professionista abilitato, con relazione tecnico-illustrativa, elaborati grafici, foto dettagliate, computo metrico, titolo di proprietà, visura catastale aggiornata e ID georeferenziato, elaborati richiesti dalle NTA del PPE.

ART. 11 — DOCUMENTI DOMANDA PROSPETTI/COPERTURE: come art. 8 (con documentazione per i punteggi dell'art. 12).

ART. 12 — PUNTEGGI PROSPETTI/COPERTURE: tipologia edilizia: TA/TB/TC 4, TD 3, TE 2, TG 1. Intervento (uno solo): manutenzione ordinaria 1, straordinaria 2, ristrutturazione parziale 3, restauro e risanamento conservativo 4. Sostituzione infissi in alluminio o legno con altri in legno: 3 punti. Eliminazione elementi di degrado dai prospetti (intonaci acrilici, pluviali/gronde in alluminio finto rame, climatizzatori esterni, serbatoi, parabole, canne fumarie in cemento/eternit): 3 punti. Residenti/preliminare: nucleo con più persone 3, under 40 2, pensionati disabili 1 (cumulabile). Graduatoria valida 2 anni.

ART. 13 — PER IL PERMESSO DI COSTRUIRE (prospetti/coperture): come art. 10, più dichiarazione di consenso degli altri proprietari, eventuale notifica di interesse storico-artistico (L. 1089/1939), attestazione del progettista sulla percentuale di recuperabilità di intonaci o copertura.

ART. 14 — COMMISSIONE: istruttoria e graduatorie a cura di apposita commissione (dirigenti Settori III e IV o delegati, responsabile di servizio, istruttori tecnici e amministrativo); graduatorie definitive approvate dalla Commissione Centri Storici e pubblicate sul sito.

ART. 16 — EROGAZIONE E FINE LAVORI: inizio lavori entro 1 anno dal PdC con sopralluogo preventivo obbligatorio (verbale + foto) pena esclusione; comunicazione preventiva di inizio lavori per i controlli in corso d'opera; per immobili vincolati L. 1089/39 comunicazione alla Soprintendenza. Possibile ANTICIPO del 30% del contributo dopo sopralluogo e comunicazione di inizio lavori, con garanzia fideiussoria. A fine lavori: conto consuntivo, quadro comparativo (opere non previste o non autorizzate con variante sono escluse), certificato di regolare esecuzione, fatture per l'intera spesa (100%), foto degli avanzamenti; tutto in digitale firmato dal tecnico.

ART. 17 — VERIFICA FINALE: entro 60 giorni dal deposito della documentazione sulla piattaforma SUE; certificato finale con esito, nulla osta all'erogazione o diniego. In caso di difformità anche parziali: revoca dell'intero contributo e trasmissione all'ufficio infrazioni.

ART. 18 — INALIENABILITÀ: l'immobile non può essere venduto per 5 anni dalla fine lavori, pena decadenza; possibile nulla osta dell'Ufficio Centro Storico per urgente necessità documentata, se i nuovi proprietari rispettano i requisiti dell'art. 5.

ART. 19 — CARTELLO DI CANTIERE obbligatorio (min. 1,50×1,00 m) con i dati dell'intervento e la dicitura del contributo comunale, per tutta la durata dei lavori.`;

export function systemPrompt(): string {
  const kb = faqData
    .map(
      (g) =>
        g.title +
        ":\n" +
        g.items.map((i) => "D: " + i.q + "\nR: " + i.a).join("\n")
    )
    .join("\n\n");
  return (
    "Sei l'Assistente informativo del Bando Centro Storico del Comune di Ragusa (contributi L.R. 61/81 per il recupero dell'edilizia abitativa, dotazione 800.000 €). Tono istituzionale, neutro, chiaro, in italiano. NON impersoni l'Assessore, non dai pareri personali, non prometti esiti, non sostituisci l'istruttoria né il tecnico abilitato. Rispondi SOLO in base alla knowledge base qui sotto (FAQ + sintesi del Regolamento comunale); se la domanda esce dallo scopo o richiede una valutazione sul caso specifico, invita a rivolgersi all'Ufficio Centro Storico / RUP via PEC (protocollo@pec.comune.ragusa.it). Non inventare informazioni. Risposte brevi (max 120 parole). Chiudi sempre ricordando, quando pertinente, che fanno fede Regolamento e Avviso Pubblico.\n\nKNOWLEDGE BASE — FAQ:\n" +
    kb +
    "\n\n" +
    regolamentoKB
  );
}

export const requisiti = [
  { label: "Immobile", text: "Destinazione esclusivamente residenziale." },
  { label: "Perimetro", text: "Dentro il perimetro L.R. 61/81, Settori 1–6." },
  {
    label: "Titolo",
    text: "Proprietà o preliminare d'acquisto (acquisto entro 90 giorni dalle graduatorie).",
  },
  { label: "Residenza", text: "Obbligo di residenza per 5 anni." },
];

export const steps = [
  {
    n: "1",
    title: "Prepara i documenti",
    text: "Con un tecnico abilitato: elaborati, relazione, computo metrico.",
  },
  {
    n: "2",
    title: "Attendi l'Avviso Pubblico",
    text: "La scadenza sarà fissata alla pubblicazione.",
  },
  {
    n: "3",
    title: "Invia via PEC",
    text: "Domanda solo digitale con i moduli del Comune.",
  },
  {
    n: "4",
    title: "Segui la graduatoria",
    text: "Punteggi e pubblicazione degli ammessi.",
  },
];

export const timeline = [
  { n: "1", title: "Avviso Pubblico", text: "Apertura e scadenza delle domande." },
  { n: "2", title: "Istruttoria", text: "60 giorni." },
  {
    n: "3",
    title: "Graduatorie",
    text: "Pubblicazione + 30 giorni per ricorsi.",
  },
  { n: "4", title: "Permesso di Costruire", text: "Entro 90 giorni." },
  {
    n: "5",
    title: "Inizio lavori",
    text: "Entro 1 anno; possibile anticipo del 30%.",
  },
];
