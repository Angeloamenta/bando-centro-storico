// Dati del bando — testi identici alla pagina originale.
// NB: il chatbot interno è stato rimosso (si usa l'embed esterno via iframe);
// system prompt e KB del Regolamento sono recuperabili dalla cronologia git.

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
        a: "Le domande vanno presentate entro il termine perentorio del 31 ottobre 2026, via PEC. Conviene preparare i documenti per tempo.",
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
    title: "Rispetta la scadenza",
    text: "Le domande vanno inviate entro il 31 ottobre 2026.",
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
  { n: "1", title: "Avviso Pubblico", text: "Domande entro il 31 ottobre 2026." },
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
