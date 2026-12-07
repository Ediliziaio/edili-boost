// Articoli accorpati in un altro più completo sullo stesso tema (07/12/2026).
// Due pagine quasi uguali si fanno concorrenza: Google ne scansiona una e la
// lascia fuori dall'indice («scansionata ma non indicizzata»). Il generatore dei
// dati del blog le salta; vercel.json le manda con un 301 all'articolo che resta.
export const postAccorpati = {
  "lead-generation-edilizia-guida-completa": "lead-generation-settore-edile-guida-2026",
  "social-media-imprese-edili-strategia-instagram-facebook": "social-media-marketing-imprese-edili-facebook-instagram",
};

// Articoli trasferiti a Edilizia in Cloud (07/12/2026). Parlavano di gestionale,
// fatture, rapportini, presenze e cantiere: il tema di Edilizia in Cloud, non di
// un'agenzia di marketing. Qui facevano concorrenza alle guide di Edilizia in Cloud
// e restavano «scansionate ma non indicizzate». Il generatore li salta; vercel.json
// li manda con un 301 alla guida di Edilizia in Cloud sullo stesso tema.
// Restano su Marketing Edile gli articoli che usano gli stessi strumenti per vendere
// (render, foto prima/dopo, recensioni, preventivi, follow-up).
export const postTrasferiti = {
  "rapportini-automatici-cantiere-ai": "https://www.ediliziaincloud.com/blog/giornale-dei-lavori-cantiere/",
  "ai-fatturazione-edilizia-sdi": "https://www.ediliziaincloud.com/blog/sistema-fatturazione-aziende-edili/",
  "fatturazione-elettronica-edilizia-sdi": "https://www.ediliziaincloud.com/blog/sistema-fatturazione-aziende-edili/",
  "ai-controllo-margini-cantiere": "https://www.ediliziaincloud.com/blog/analisi-margini-imprese-edili/",
  "controllo-margini-commessa-edile": "https://www.ediliziaincloud.com/blog/analisi-margini-imprese-edili/",
  "ai-documenti-cantiere-checklist": "https://www.ediliziaincloud.com/blog/documentazione-obbligatoria-cantiere-2025/",
  "ai-report-settimanali-cantiere": "https://www.ediliziaincloud.com/blog/report-avanzamento-cantiere-guida/",
  "ai-formazione-squadre-cantiere": "https://www.ediliziaincloud.com/blog/come-organizzare-cantiere-edile/",
  "ai-assistente-imprenditore-edile": "https://www.ediliziaincloud.com/funzionalita/agenti-ai/",
  "ai-edilizia-in-cloud-gestionale": "https://www.ediliziaincloud.com/funzionalita/agenti-ai/",
  "gestionale-edilizia-cloud-imprese-edili": "https://www.ediliziaincloud.com/blog/come-scegliere-software-gestionale-edilizia/",
  "software-gestione-cantieri-imprese-edili": "https://www.ediliziaincloud.com/blog/gestione-cantieri-digitale/",
  "app-cantiere-mobile-imprese-edili": "https://www.ediliziaincloud.com/funzionalita/gestione-cantieri/",
  "presenze-geolocalizzate-cantiere-hr": "https://www.ediliziaincloud.com/blog/gestione-operai-cantiere-presenze-ore/",
  "edilizia-in-cloud-demo-imprese-edili": "https://www.ediliziaincloud.com/demo/",
  "gestionale-edilizia-lead-preventivi-cantieri": "https://www.ediliziaincloud.com/blog/crm-edilizia-gestire-lead-preventivi-follow-up/",
  "software-edilizia-per-serramentisti": "https://www.ediliziaincloud.com/per/serramentisti/",
  "gestionale-ristrutturazioni-casa": "https://www.ediliziaincloud.com/per/ristrutturatori/",
  "gestionale-fotovoltaico-sopralluoghi-pratiche": "https://www.ediliziaincloud.com/per/fotovoltaico/",
  "ai-fotovoltaico-sopralluoghi-pratiche": "https://www.ediliziaincloud.com/per/fotovoltaico/",
};
