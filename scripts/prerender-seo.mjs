import { verticalLandingPages } from "../src/data/verticalLandingPages.shared.js";
import { servicePage, serviceBodyHtml, serviceFaqs, blogPage, blogPathsHtml, blogFaqs } from "../src/data/marketingEditorialPages.js";
import { renderPriorityPaths } from "../src/data/render-priority-paths.mjs";
import { selectRelatedPosts } from "../src/data/relatedPosts.js";
import { seoConsulting } from "../src/data/seoConsulting.js";
import { writeStaticRoute, writeNotFound, replaceRootContent } from "./static-routing.mjs";
import { readFile, writeFile, copyFile, access } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { seoExpansionPosts } from "../src/data/seoExpansionPosts.js";
import { ediliziaCloudPages, ediliziaCloudFaqs } from "../src/data/ediliziaCloudContent.js";
import { cloudAiSeoPosts } from "../src/data/cloudAiSeoPosts.js";
import { homeFaqs } from "../src/data/homeFaqs.js";
import { getPageFaq } from "../src/data/pageFaqs.js";
import { blogCovers } from "../src/data/blogCovers.js";
import { aeoPosts } from "../src/data/aeoPosts.js";
import { rewrittenPosts } from "../src/data/rewrittenPosts.js";
import { marketingHubs, marketingHubKeys } from "../src/data/marketingHubs.js";
import { pillarTrovareClienti } from "../src/data/pillarTrovareClienti.js";
import { pillarCostoMarketing } from "../src/data/pillarCostoMarketing.js";
import { pillarLeadGeneration } from "../src/data/pillarLeadGeneration.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const dist = path.join(root, "dist");
const siteUrl = "https://www.marketingedile.com";
const siteName = "MARKETING EDILE®";
const defaultImage = `${siteUrl}/og-image.jpg`;

const pageKeywords = {
  home: ["marketing edilizia", "agenzia marketing edile", "lead generation imprese edili", "marketing serramenti", "clienti per aziende edili"],
  servizi: ["servizi marketing edilizia", "strategia marketing imprese edili", "advertising aziende edili", "landing page serramenti"],
  prezzi: ["costo marketing edilizia", "marketing a percentuale", "agenzia marketing senza fisso", "marketing a provvigione edilizia"],
  casiStudio: ["casi studio marketing edile", "risultati marketing edilizia", "lead generation infissi risultati"],
  chiSiamo: ["chi è Marketing Edile", "agenzia marketing specializzata edilizia", "Florin Andriciuc Marketing Edile"],
  contattaci: ["contattare agenzia marketing edile", "valutazione gratuita marketing edilizia", "consulenza marketing imprese edili"],
  blog: ["blog marketing edilizia", "strategie marketing imprese edili", "guide lead generation edile", "SEO locale edilizia"],
  materialiGratuiti: ["risorse gratuite imprenditori edili", "manuali marketing edilizia gratis", "CRM gratuito aziende edili"],
  offerta: ["offerta marketing edile", "sistema acquisizione clienti edilizia", "marketing garantito imprese edili"],
  serramenti: ["marketing serramenti", "marketing infissi", "lead generation serramenti", "pubblicità showroom infissi"],
  ristrutturazioni: ["marketing ristrutturazioni", "lead generation ristrutturazioni", "clienti impresa ristrutturazione"],
  fotovoltaico: ["marketing fotovoltaico", "lead generation fotovoltaico", "clienti fotovoltaico"],
  impiantisti: ["marketing impiantisti", "lead generation impiantisti", "clienti per idraulici"],
  tetti: ["marketing rifacimento tetti", "lead generation coperture", "clienti rifacimento tetto"],
  ediliziaCloud: ["edilizia in cloud", "gestionale edilizia", "crm edilizia", "gestione cantieri", "preventivi edilizia software"],
};

const staticRoutes = [
  seoConsulting,
  {
    path: "/",
    title: "Marketing per imprese edili e serramentisti",
    description: "Dalla richiesta di preventivo al contratto. Scopri come Marketing Edile organizza campagne, qualificazione dei contatti e sopralluoghi per imprese edili e serramentisti.",
    keywords: pageKeywords.home,
    h1: "Marketing per aziende edili e serramenti",
    editorialContent: "<section class=\"mx-auto max-w-3xl px-6 py-10\" aria-labelledby=\"esempio-operativo\">\n              <h2 id=\"esempio-operativo\" class=\"text-2xl font-bold leading-tight\">Marketing per imprese edili. Quanto costa un lavoro firmato?</h2>\n              <p class=\"my-4 leading-relaxed\">Esempio illustrativo. Due campagne per ristrutturazioni spendono 1.200 € ciascuna. La prima genera 60 richieste e un contratto. La seconda porta 24 richieste e tre contratti. Il contatto costa rispettivamente 20 e 50 €, ma per acquisire un lavoro spendi 1.200 € nel primo caso e 400 € nel secondo.</p><p class=\"my-4 leading-relaxed\">Per fare lo stesso confronto in azienda, segna la provenienza di ogni richiesta e seguila fino a sopralluogo, preventivo e firma. Confronta gruppi di contatti che hanno avuto lo stesso tempo per decidere e verifica il margine dei lavori acquisiti prima di aumentare la spesa.</p>\n              <h3 class=\"mt-6 text-xl font-bold\">Dalla richiesta di preventivo al sopralluogo</h3><p class=\"my-4 leading-relaxed\">Per una ristrutturazione, chiedi subito comune, tipo di intervento e data prevista di inizio. Se il lavoro rientra nella zona e nei servizi coperti, assegna la richiamata a una persona e fissa il prossimo passo. A fine settimana verifica quali sopralluoghi hanno prodotto un preventivo e quali richieste attendono ancora una risposta.</p><p class=\"my-4\"><a class=\"font-semibold underline underline-offset-4\" href=\"/consulenza-seo-imprese-edili\">Consulenza SEO per imprese edili e serramentisti</a></p><a class=\"font-semibold underline underline-offset-4\" href=\"/contattaci\">Valuta con noi le tue campagne</a>\n            </section>",
  },
  {
    ...blogPage,
    keywords: pageKeywords.blog,
    editorialContent: blogPathsHtml,
    faqs: blogFaqs,
  },
  {
    ...servicePage,
    sections: undefined,
    keywords: pageKeywords.servizi,
    editorialContent: serviceBodyHtml,
    faqs: serviceFaqs,
  },
  {
    path: "/prezzi",
    title: "Prezzi — Marketing a Percentuale",
    description: "Marketing Edile® lavora solo a percentuale sulle vendite. Nessun canone fisso, nessun anticipo. Se non vendiamo, non ci devi nulla.",
    keywords: pageKeywords.prezzi,
    h1: "Prezzi marketing a percentuale",
    // Corpo statico della pagina: le regole del compenso come le dice la pagina React.
    editorialContent: `
      <section aria-labelledby="come-funziona-compenso">
        <h2 id="come-funziona-compenso">Come funziona il compenso</h2>
        <ul>
          <li>Nessun canone fisso e nessun anticipo.</li>
          <li>Si concorda un sistema di tracciamento delle vendite. Si parte dal 3% sul venduto generato, e la percentuale scende man mano che il venduto cresce.</li>
          <li>La percentuale si applica solo alle commesse chiuse grazie ai contatti generati: se nel mese le vendite generate sono zero, non c'è fattura.</li>
          <li>Il budget pubblicitario è a carico dell'impresa ed è gestito da Marketing Edile, che non ci guadagna sopra.</li>
        </ul>
      </section>
      <section aria-labelledby="esempio-compenso">
        <h2 id="esempio-compenso">Un esempio con i numeri</h2>
        <p>In un mese le campagne portano richieste che diventano commesse firmate per 100.000 €. Al 3% il compenso di Marketing Edile è di 3.000 €. Il budget pubblicitario di quel mese si paga a parte, direttamente alle piattaforme.</p>
        <p>Se nel mese le commesse generate sono zero, il compenso è zero. Se il venduto cresce, la percentuale scende: le soglie si fissano per iscritto all'inizio, insieme al modo in cui si tracciano le vendite. Contano solo le commesse che arrivano dai contatti generati dalle campagne.</p>
      </section>
      <section aria-labelledby="chi-fa-cosa">
        <h2 id="chi-fa-cosa">Marketing Edile o ClientiEdili: chi fa cosa</h2>
        <p><strong>Marketing Edile</strong> gestisce le campagne che portano richieste di preventivo ed è pagata a percentuale sulle vendite generate. Il budget pubblicitario è dell'impresa.</p>
        <p><strong>ClientiEdili</strong>, dello stesso fondatore, costruisce la presenza online: sito web, scheda Google, SEO locale. Se il sito non c'è ancora, conviene partire da lì: <a href="https://clientiedili.com/servizi">i servizi di ClientiEdili</a>.</p>
      </section>`,
  },
  {
    path: "/casi-studio",
    title: "Casi Studio — Risultati Aziende Edili",
    description: "€60M+ di fatturato per 47+ aziende edili. Casi studio: Green Energy +€300k, Teda Infissi €30-40k/mese, Renova Tetto +€600k.",
    keywords: pageKeywords.casiStudio,
    h1: "Casi studio Marketing Edile",
  },
  {
    path: "/chi-siamo",
    title: "Chi Siamo — Agenzia Marketing Edile",
    description: "Marketing Edile® nasce dalla vendita sul campo: 8+ anni nel settore edile, azienda di serramenti propria e modello a provvigione unico.",
    keywords: pageKeywords.chiSiamo,
    h1: "Chi siamo",
  },
  {
    path: "/contattaci",
    title: "Contattaci — Valutazione Gratuita",
    description: "Valutazione gratuita per la tua azienda edile. Risposta entro 24h, nessun impegno. Solo 3 posti al mese. Milano.",
    keywords: pageKeywords.contattaci,
    h1: "Contatta Marketing Edile",
  },
  {
    path: "/fissa-appuntamento",
    lastmod: "2026-09-04",
    title: "Fissa la Tua Consulenza | Marketing Edile",
    description: "Consulenza gratuita di 45 minuti con Marketing Edile\u00ae. Solo 3 nuove aziende edili al mese, una per provincia. Paghi solo sulle vendite chiuse.",
    keywords: pageKeywords.fissaAppuntamento,
    h1: "Fissa la tua consulenza",
    sections: [
      {
        title: "Quando ha senso fissare la consulenza",
        text: "Hai gi\u00e0 pagato un'agenzia: canone fisso, sei mesi, report pieni di grafici e due contratti firmati. Oppure i contatti arrivano ma i clienti no: chiedono il prezzo, dicono che ci pensano, spariscono. Oppure il passaparola ha retto per anni, poi \u00e8 arrivato il mese vuoto e non sai da dove far uscire il prossimo lavoro. Il problema non sei tu: \u00e8 il modo in cui ti hanno venduto il marketing, dove tu paghi prima e l'agenzia incassa comunque.",
      },
      {
        title: "Noi lavoriamo a provvigione, tu investi solo in pubblicit\u00e0",
        text: "La maggior parte delle agenzie chiede un canone fisso ogni mese, spesso un costo di setup iniziale, e in pi\u00f9 il budget pubblicitario resta comunque a carico dell'azienda: incassano lo stesso anche a zero contratti firmati, quindi il rischio \u00e8 tutto tuo. Marketing Edile lavora solo a provvigione sulle vendite chiuse: zero canone fisso, zero costi di setup. L'unica cosa che devi mettere \u00e8 il budget pubblicitario, che resta di tua propriet\u00e0 e va sulle tue campagne. Se non vendi, non guadagniamo: per questo ti diciamo subito se i numeri non ci sono.",
      },
      {
        title: "Come funziona la consulenza",
        text: "Si prenota direttamente dal calendario in pagina: si vedono gli orari liberi e si sceglie giorno e ora in un minuto, senza aspettare di essere richiamati. La conferma arriva subito per email, con un promemoria il giorno prima e un'ora prima. La videochiamata dura 45 minuti e parte dai numeri veri: quanti preventivi fai al mese, quanti ne chiudi, qual \u00e8 il ticket medio, da dove arrivano oggi i clienti. Alla fine sai se possiamo aiutarti oppure no, detto senza giri di parole. Se nessun orario va bene si pu\u00f2 scrivere su WhatsApp.",
      },
      {
        title: "Il sistema, spiegato passo per passo",
        text: "Si parte dai numeri dell'azienda: quanti preventivi fa al mese, quanti ne chiude, qual \u00e8 il ticket medio, da dove arrivano oggi i clienti e quanto raggio copre. Poi si costruiscono offerta e annunci partendo dal risultato che vuole il cliente finale, non dal prodotto, e si mandano in campagna su Meta e Google geolocalizzate sulla zona. Chi clicca arriva su una pagina dedicata al settore, lascia i dati e risponde alle domande che contano: i curiosi si fermano l\u00ec. I contatti entrano nel CRM e il richiamo parte subito, perch\u00e9 un contatto richiamato dopo tre giorni ha gi\u00e0 parlato con altri due. In agenda arrivano appuntamenti con persone che sanno chi sei e quanto costi. Ogni settimana il budget si sposta su ci\u00f2 che ha prodotto vendite vere, non clic.",
      },
      {
        title: "Cosa mettiamo noi e cosa metti tu",
        text: "Marketing Edile mette strategia e offerta costruite sul mercato e sulla zona dell'azienda, annunci e creativit\u00e0, una pagina dedicata al settore invece del sito generico, tracciamento e CRM configurati, qualificazione e follow-up dei contatti, e l'ottimizzazione continua sui contratti chiusi. L'azienda cliente mette il budget pubblicitario, che resta di sua propriet\u00e0 e va sulle sue campagne, qualcuno che richiami chi lascia i dati, la capacit\u00e0 di gestire i nuovi appuntamenti e la provvigione solo sulle vendite chiuse davvero.",
      },
      {
        title: "Con chi parli in consulenza",
        text: "Marketing Edile \u00e8 fondata da Florin Andriciuc: il padre ha un'azienda edile e da 8 anni si occupa solo di portare clienti alle aziende di questo settore \u2014 serramentisti, imprese di ristrutturazione, fotovoltaico, tetti. A fine 2023 ha aperto una propria azienda di serramenti per provare sul campo lo stesso sistema: 400.000 euro di vendite nei primi 3 mesi e oltre 2 milioni in due anni. Non \u00e8 un'agenzia generalista che ha aggiunto l'edilizia ai settori serviti.",
      },
      {
        title: "Cosa \u00e8 successo a chi ha gi\u00e0 fatto questa call",
        text: "Renova Tetto ha generato oltre 600.000 euro di vendite in rifacimento tetti, estendendo la copertura a tutto il Veneto. Renova Solution ha superato i 500.000 euro in 12 mesi di flusso commerciale costante nel fotovoltaico. Green Energy Group \u00e8 passata da contatti sporadici a oltre 300.000 euro in 2 mesi. Sono casi reali pubblicati per intero nella sezione casi studio, con settore, situazione di partenza e risultati.",
      },
      {
        title: "Perch\u00e9 i posti sono 3 e non trenta",
        text: "Marketing Edile non incassa canoni fissi: guadagna solo quando l'azienda cliente vende. Ogni azienda presa in carico costa mesi di lavoro e budget prima di generare un euro di ricavo, quindi ne seguiamo 3 nuove al mese. Non \u00e8 una tattica per far correre: \u00e8 quante aziende riusciamo a seguire bene con un modello a provvigione sulle vendite chiuse.",
      },
      {
        title: "Una sola azienda per provincia",
        text: "Prendiamo un solo cliente per provincia. Se lavoriamo con un serramentista a Brescia non lavoriamo con il suo concorrente: far competere due nostri clienti sullo stesso pubblico fa salire il costo dei contatti e danneggia entrambi. Chi entra per primo si prende la provincia e, finch\u00e9 resta cliente, quella zona resta sua. Quando una provincia \u00e8 occupata non possiamo farci niente.",
      },
      {
        title: "Chi pu\u00f2 prenotare la consulenza",
        text: "Imprese edili, serramentisti e showroom infissi, aziende di ristrutturazioni, installatori fotovoltaico, impiantisti e specialisti di tetti e coperture. Servono due cose: una struttura capace di gestire nuovi appuntamenti senza affogare, e un budget pubblicitario da investire, che resta sempre di propriet\u00e0 dell'azienda. Se manca una delle due lo diciamo durante la call, invece di far perdere tempo.",
      },
    ],
    links: [
      { href: "/offerta", label: "Come funziona il modello a provvigione" },
      { href: "/prezzi", label: "Prezzi: marketing a percentuale" },
      { href: "/casi-studio", label: "Casi studio e risultati reali" },
      { href: "/marketing-serramenti", label: "Agenzia marketing serramenti" },
      { href: "/marketing-edilizia", label: "Agenzia marketing edilizia" },
      { href: "/contattaci", label: "Contatta Marketing Edile" },
    ],
  },
  {
    path: "/offerta",
    title: "Offerta — Acquisizione Clienti Edili",
    description: "Marketing Edile® porta clienti pronti all'acquisto. Solo a percentuale, nessun canone fisso. Se non vendiamo, non ci devi nulla.",
    keywords: pageKeywords.offerta,
    h1: "Offerta acquisizione clienti edili",
  },
  {
    path: "/materiali-gratuiti",
    title: "Risorse Gratuite Imprenditori Edili",
    description: "Manuali PDF, CRM gratuito, video e community per imprenditori edili. Chiudi più preventivi e trova nuovi clienti.",
    keywords: pageKeywords.materialiGratuiti,
    h1: "Risorse gratuite per imprenditori edili",
  },
  ...Object.values(ediliziaCloudPages).map((page) => ({
    path: `/ecosistema/${page.slug}`,
    title: page.title,
    description: page.description,
    keywords: page.keywords,
    h1: page.h1,
    links: [
      { href: "https://www.ediliziaincloud.com/", label: "Edilizia in Cloud" },
      { href: "https://www.ediliziaincloud.com/funzionalita", label: "Funzionalità Edilizia in Cloud" },
      { href: "https://www.ediliziaincloud.com/blog/crm-edilizia-gestire-lead-preventivi-follow-up/", label: "Gestionale edilizia: lead, preventivi e cantieri" },
      { href: "/blog/crm-edilizia-non-perdere-lead-marketing", label: "CRM edilizia e lead marketing" },
    ],
  })),
  {
    path: "/settori/serramenti",
    title: "Marketing Serramenti | Solo a Provvigione",
    description: "Marketing per serramentisti a provvigione. Zero canone fisso. Paghi solo sulle vendite chiuse. €60M+ generati per 47+ aziende edili.",
    keywords: pageKeywords.serramenti,
    h1: "Marketing per serramentisti",
  },
  {
    path: "/settori/ristrutturazioni",
    title: "Marketing Ristrutturazioni | Lead e Clienti Reali",
    description: "Marketing ristrutturazioni a provvigione: lead qualificati per imprese edili. 47+ aziende, €60M+ generati, zero canone fisso.",
    keywords: pageKeywords.ristrutturazioni,
    h1: "Marketing per ristrutturazioni",
  },
  {
    path: "/settori/fotovoltaico",
    title: "Marketing Fotovoltaico — Lead a Provvigione",
    description: "Lead qualificati per aziende fotovoltaico. Zero fisso, solo provvigione. +€300K in 2 mesi per Green Energy Group.",
    keywords: pageKeywords.fotovoltaico,
    h1: "Marketing per fotovoltaico",
  },
  {
    path: "/settori/impiantisti",
    title: "Marketing Impiantisti | Clienti a Provvigione",
    description: "Marketing per impiantisti a provvigione: clienti per idraulici, elettricisti e climatizzazione. Zero canone, paghi solo su commesse chiuse.",
    keywords: pageKeywords.impiantisti,
    h1: "Marketing per impiantisti",
  },
  {
    path: "/settori/tetti",
    title: "Marketing Tetti — Lead per Rifacimento Coperture",
    description: "Lead qualificati per aziende di tetti e coperture. Solo a provvigione. Renova Tetto: +€600K in 12 mesi. Scopri il sistema.",
    keywords: pageKeywords.tetti,
    h1: "Marketing per tetti e coperture",
  },
  ...Object.values(verticalLandingPages).map(page => ({
    path: '/settori/' + page.slug, title: page.title, description: page.description,
    keywords: page.keywords, h1: page.h1, lastmod: '2026-12-01',
  })),
  {
    path: "/grazie",
    title: "Grazie — Richiesta ricevuta",
    description: "Abbiamo ricevuto la tua richiesta. Verrai contattato nelle prossime ore da un nostro consulente.",
    keywords: ["grazie", "richiesta ricevuta"],
    h1: "Grazie! Abbiamo ricevuto la tua richiesta",
    noindex: true,
  },
  {
    path: "/privacy-policy",
    title: "Privacy Policy",
    description: "Informativa sulla privacy di Domus Group S.r.l. ai sensi dell'Art. 13 del Regolamento UE 2016/679 (GDPR).",
    keywords: ["privacy policy", "Marketing Edile", "Domus Group"],
    h1: "Privacy Policy",
  },
  {
    path: "/cookie-policy",
    title: "Cookie Policy",
    description: "Informativa sull'utilizzo dei cookie sul sito di Marketing Edile by Domus Group S.r.l.",
    keywords: ["cookie policy", "Marketing Edile", "Domus Group"],
    h1: "Cookie Policy",
  },
];

const esc = (value = "") =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const stripHtml = (value = "") => value.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();

function slugDate(value) {
  return new Date(value).toISOString().split("T")[0];
}

function fullTitle(title) {
  if (!title) return "Marketing Edile® — Marketing per Aziende Edili";
  // Se il brand c'e' gia' nel titolo non va riappeso: "... | Marketing Edile |
  // Marketing Edile" e' un titolo sprecato agli occhi di Google.
  if (/marketing edile/i.test(title)) return title.length <= 60 ? title : title.slice(0, 60).replace(/\s+\S*$/, "");
  const withBrand = `${title} | Marketing Edile`;
  if (withBrand.length <= 60) return withBrand;      // brand incluso se ci sta
  if (title.length <= 60) return title;              // altrimenti solo il titolo
  return title.slice(0, 60).replace(/\s+\S*$/, "");  // ultimo caso: taglio a confine parola
}

// Google tronca le description oltre ~155 char: le accorciamo a confine di parola.
function clampDesc(desc, max = 155) {
  if (!desc || desc.length <= max) return desc || "";
  return desc.slice(0, max).replace(/\s+\S*$/, "").replace(/[\s,;:.–—-]+$/, "") + "…";
}

function canonicalFor(routePath) {
  return routePath === "/" ? siteUrl : `${siteUrl}${routePath}`;
}

function imageUrl(image) {
  if (!image) return defaultImage;
  return image.startsWith("http") ? image : `${siteUrl}${image}`;
}

function breadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: siteName,
    url: siteUrl,
    description: "Dalla richiesta di preventivo al contratto. Scopri come Marketing Edile organizza campagne, qualificazione dei contatti e sopralluoghi per imprese edili e serramentisti.",
    inLanguage: "it-IT",
    publisher: { "@id": `${siteUrl}/#organization` },
  };
}

// Allineato a generateOrganizationSchema di src/lib/seo.ts: è la versione che
// Google e i motori AI vedono nell'HTML statico, quindi deve essere quella ricca.
function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: siteName,
    legalName: "Domus Group S.r.l.",
    url: siteUrl,
    logo: `${siteUrl}/logo.png`,
    description: "Dalla richiesta di preventivo al contratto. Scopri come Marketing Edile organizza campagne, qualificazione dei contatti e sopralluoghi per imprese edili e serramentisti.",
    foundingDate: "2018",
    founder: { "@type": "Person", name: "Florin Andriciuc", jobTitle: "Fondatore & CEO" },
    address: {
      "@type": "PostalAddress",
      streetAddress: "Via Aurelio Saffi 29",
      addressLocality: "Milano",
      postalCode: "20123",
      addressRegion: "Lombardia",
      addressCountry: "IT",
    },
    contactPoint: {
      "@type": "ContactPoint",
      email: "Amministrazione@domusgroupitalia.it",
      contactType: "customer service",
      areaServed: "IT",
      availableLanguage: "Italian",
    },
    sameAs: [
      "https://facebook.com/marketingedile",
      "https://instagram.com/marketingedile",
      "https://linkedin.com/company/marketingedile",
      "https://youtube.com/@marketingedile",
    ],
    knowsAbout: [
      "Marketing per imprese edili",
      "Lead generation settore edile",
      "Marketing serramenti e infissi",
      "Pubblicità per aziende di costruzioni",
      "Marketing fotovoltaico",
      "Acquisizione clienti edilizia",
    ],
    areaServed: "IT",
  };
}

function articleSchema(post) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${siteUrl}/blog/${post.slug}`,
    headline: post.title,
    description: post.seoDescription || post.excerpt,
    image: imageUrl(post.cover),
    datePublished: post.publishedAt,
    dateModified: post.updatedAt || post.publishedAt,
    author: {
      "@type": "Person",
      name: "Florin Andriciuc",
      url: `${siteUrl}/chi-siamo`,
      sameAs: ["https://florinandriciuc.com"],
    },
    publisher: { "@id": `${siteUrl}/#organization` },
    mainEntityOfPage: `${siteUrl}/blog/${post.slug}`,
    inLanguage: "it-IT",
    articleSection: post.category,
    keywords: post.tags.join(", "),
    wordCount: stripHtml(post.content).split(/\s+/).filter(Boolean).length,
    timeRequired: `PT${post.readingTime}M`,
  };
}

// Use the same generated records that React fetches. Parsing TypeScript with
// a content-template regex can join one post's metadata to another post's body.
async function getBlogPosts() {
  const directory = path.join(root, "public", "blog-data");
  const index = JSON.parse(await readFile(path.join(directory, "index.json"), "utf8"));
  const posts = await Promise.all(index.map(async (entry) => {
    if (!/^[a-z0-9-]+$/.test(entry.slug)) throw new Error(`Invalid blog slug: ${entry.slug}`);
    const post = JSON.parse(await readFile(path.join(directory, "posts", `${entry.slug}.json`), "utf8"));
    if (post.slug !== entry.slug || post.status !== "published" || !post.content) {
      throw new Error(`Invalid published blog record: ${entry.slug}`);
    }
    return {
      id: post.id,
      slug: post.slug,
      title: post.title,
      excerpt: post.excerpt,
      cover: blogCovers[post.slug] || post.cover_image_url,
      category: post.category,
      tags: post.tags,
      publishedAt: post.published_at,
      updatedAt: post.updated_at,
      readingTime: post.reading_time,
      featured: post.featured,
      status: post.status,
      seoTitle: post.seo_title,
      seoDescription: post.seo_description,
      content: post.content,
      faqs: post.faqs,
    };
  }));
  if (new Set(posts.map(post => post.slug)).size !== posts.length) {
    throw new Error("Duplicate generated blog slug");
  }
  return posts;
}

function faqPageSchema(faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

function faqHtml(faqs) {
  return `
      <section class="seo-fallback-faq" aria-label="Domande frequenti">
        <h2>Domande frequenti su Marketing Edile®</h2>
        <dl>
          ${faqs
            .map((faq) => `<dt>${esc(faq.question)}</dt><dd>${esc(faq.answer)}</dd>`)
            .join("\n          ")}
        </dl>
      </section>
  `;
}

function seoHead(route) {
  const title = fullTitle(route.title);
  const canonical = canonicalFor(route.path);
  const img = imageUrl(route.image);
  let jsonLd = route.jsonLd;
  if (!jsonLd) {
    jsonLd = [
      organizationSchema(),
      websiteSchema(),
      breadcrumbSchema([
        { name: "Home", url: siteUrl },
        ...(route.path === "/" ? [] : [{ name: route.h1 || route.title, url: canonical }]),
      ]),
    ];
    if (route.faqs && route.faqs.length) jsonLd.push(faqPageSchema(route.faqs));
  }

  return `
    <title>${esc(title)}</title>
    <meta name="description" content="${esc(clampDesc(route.description))}">
    <meta name="keywords" content="${esc((route.keywords || []).join(", "))}">
    <meta name="author" content="Marketing Edile®">
    <meta name="publisher" content="Marketing Edile®">
    <meta name="robots" content="${route.noindex ? "noindex, nofollow" : "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"}">
    <link rel="canonical" href="${esc(canonical)}">
    <meta property="og:type" content="${route.type || "website"}">
    <meta property="og:url" content="${esc(canonical)}">
    <meta property="og:title" content="${esc(title)}">
    <meta property="og:description" content="${esc(route.description)}">
    <meta property="og:image" content="${esc(img)}">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:site_name" content="${siteName}">
    <meta property="og:locale" content="it_IT">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${esc(title)}">
    <meta name="twitter:description" content="${esc(route.description)}">
    <meta name="twitter:image" content="${esc(img)}">
    ${route.type === "article" ? `
    <meta property="article:published_time" content="${esc(route.publishedAt)}">
    ${route.updatedAt ? `<meta property="article:modified_time" content="${esc(route.updatedAt)}">` : ""}
    <meta property="article:author" content="Florin Andriciuc">
    ${(route.tags || []).map((tag) => `<meta property="article:tag" content="${esc(tag)}">`).join("\n    ")}
    ` : ""}
    ${jsonLd.map((schema) => `<script type="application/ld+json">${JSON.stringify(schema)}</script>`).join("\n    ")}
  `;
}

/* Firma dell'entità fondatore, dentro l'HTML PRERENDERIZZATO.
   Il footer React vive solo lato client e non finisce mai in questo output: un link
   messo lì sarebbe invisibile all'HTML iniziale. Qui invece entra in tutte le pagine
   statiche, con anchor branded costante ("Florin Andriciuc"). */
const authorFooter = `
      <nav aria-label="Pagine principali Marketing Edile">
        <a href="/">Home</a> ·
        <a href="/chi-siamo">Chi siamo</a> ·
        <a href="/servizi">Servizi</a> ·
        <a href="/casi-studio">Casi studio</a> ·
        <a href="/prezzi">Prezzi</a> ·
        <a href="/blog">Blog</a> ·
        <a href="/materiali-gratuiti">Materiali gratuiti</a> ·
        <a href="/contattaci">Contattaci</a> ·
        <a href="/privacy-policy">Privacy Policy</a> ·
        <a href="/cookie-policy">Cookie Policy</a>
      </nav>
      <p class="seo-fallback-author">
        Un progetto di
        <a href="https://www.florinandriciuc.com/chi-sono" rel="author">Florin Andriciuc</a>,
        founder e CEO di AEDIX.
      </p>`;

function verticalLandingHtml(page) {
  const list = items => '<ul>' + items.map(item => '<li>' + esc(item) + '</li>').join('') + '</ul>';
  return '<p>' + esc(page.lead) + '</p><p>' + esc(page.proof) + '</p>'
    + '<h2>Cosa blocca la crescita</h2>' + list(page.painPoints)
    + '<h2>Come ti posizioniamo</h2>' + page.systemSteps.map(step => '<h3>' + esc(step.title) + '</h3><p>' + esc(step.text) + '</p>').join('')
    + '<section><h2>' + esc(page.brief.title) + '</h2><p>' + esc(page.brief.intro) + '</p>'
    + '<h3>Le informazioni da preparare</h3>' + list(page.brief.inputs)
    + '<h3>I numeri da seguire</h3>' + list(page.brief.metrics)
    + '<h3>Un esempio di percorso</h3><p>' + esc(page.brief.example) + '</p></section>'
    + '<p><a href="/contattaci">Candidati ora</a> · <a href="/casi-studio">Vedi casi studio</a></p>';
}

/* Pulsante «Aggiungi ai preferiti su Google»: solo nelle pagine articolo, nell'HTML
   iniziale. Link diretto, senza lo script di Google. Stesso markup di
   src/components/GooglePreferiti.tsx. */
const googlePreferitiHtml = `<div class="gpref-wrap"><a class="gpref" href="https://www.google.com/preferences/favorites?q=marketingedile.com" target="_blank" rel="noopener" aria-label="Aggiungi Marketing Edile ai preferiti su Google"><svg viewBox="0 0 48 48" width="18" height="18" aria-hidden="true" focusable="false"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg><span>Aggiungi ai preferiti su Google</span></a></div>`;

function fallbackContent(route) {
  if (route.articleContent) {
    return `
      <article class="seo-fallback">
        <a href="/blog">Blog Marketing Edile</a>
        <h1>${esc(route.h1)}</h1>
        <p>${esc(route.description)}</p>
        ${googlePreferitiHtml}
        ${route.image ? `<figure><img src="${esc(imageUrl(route.image))}" alt="${esc(route.h1)}" width="1200" height="630" decoding="async" fetchpriority="high" style="width:100%;height:auto;border-radius:12px"></figure>` : ""}
        <div data-editorial-body>${route.articleContent}</div>
        ${route.relatedPosts?.length ? `<nav aria-label="Guide correlate"><h2>Guide correlate</h2><ul>${route.relatedPosts.map(post => `<li><a href="/blog/${esc(post.slug)}">${esc(post.title)}</a></li>`).join("")}</ul></nav>` : ""}
      </article>${authorFooter}
    `;
  }

  return `
    <section class="seo-fallback">
      <h1>${esc(route.h1 || route.title)}</h1>
      <p>${esc(route.description)}</p>
      ${route.intro && !route.editorialContent ? `<p>${esc(route.intro)}</p>` : ""}
      ${route.editorialContent || ""}
      ${route.sections ? route.sections.map((s) => `<h2>${esc(s.title)}</h2><p>${esc(s.text)}</p>`).join("") : ""}
      ${route.resource ? `<section><h2>${esc(route.resource.title)}</h2><p>${esc(route.resource.description)}</p><ul>${route.deliverables.map(item => `<li><h3>${esc(item.title)}</h3><p>${esc(item.text)}</p></li>`).join("")}</ul><a href="${esc(route.resource.href)}" download>Scarica il modello CSV, senza registrazione</a><p>Apribile con Excel, Google Fogli e LibreOffice. Perimetro, tempi e consegne del servizio si concordano prima dell’avvio.</p></section>` : ""}
      ${route.links ? `<nav><ul>${route.links.map((link) => `<li><a href="${esc(link.href)}">${esc(link.label)}</a></li>`).join("")}</ul></nav>` : ""}
      ${route.faqs ? faqHtml(route.faqs) : ""}
    </section>${authorFooter}
  `;
}

function replaceSeo(indexHtml, route) {
  const cleaned = indexHtml
    .replace(/<title>[\s\S]*?<\/title>/i, "")
    .replace(/\s*<meta\s+(?:name|property)="(?:description|keywords|author|publisher|robots|og:[^"]+|twitter:[^"]+|article:[^"]+)"[^>]*>\s*/gi, "\n")
    .replace(/\s*<link\s+rel="canonical"[^>]*>\s*/gi, "\n")
    .replace(/\s*<script\s+type="application\/ld\+json">[\s\S]*?<\/script>\s*/gi, "\n");

  return replaceRootContent(
    cleaned.replace("</head>", `${seoHead(route)}\n  </head>`),
    fallbackContent(route) + (route.path === "/" ? renderPriorityPaths() : ""),
  );
}

async function writeRoute(indexHtml, route) {
  const html = replaceSeo(indexHtml, route);
  await writeStaticRoute(dist, route.path, html);
}

async function maybeCopyCover(cover) {
  if (!cover || cover.startsWith("http")) return;
  const filename = cover.replace(/^\//, "");
  const destination = path.join(dist, filename);
  const candidates = [
    path.join(root, "public", filename),
    path.join(root, "src/assets", filename),
  ];

  for (const candidate of candidates) {
    try {
      await access(candidate);
      await copyFile(candidate, destination);
      return;
    } catch {
      // Try next location.
    }
  }
}

// Data ultimo aggiornamento REALE dei contenuti delle pagine statiche (non degli
// articoli, che hanno le proprie date). Da bumpare a mano quando si tocca il
// contenuto di una pagina statica: usare la data del build renderebbe "aggiornate"
// tutte le pagine a ogni deploy, e Google smette di fidarsi del lastmod.
const STATIC_CONTENT_LASTMOD = "2026-08-06";

function sitemapXml(routes) {
  const entries = routes
    .filter((route) => !route.noindex)
    .map((route) => {
      const loc = canonicalFor(route.path);
      // route.lastmod: override per singola pagina statica (es. pagina nuova pubblicata
      // oggi), cosi non serve bumpare la data di TUTTE le pagine per una sola.
      const lastmod = route.publishedAt
        ? slugDate(route.updatedAt || route.publishedAt)
        : route.lastmod || STATIC_CONTENT_LASTMOD;
      // Gli hub verticali sono le pagine che devono ricevere più autorità: priorità 0.9.
      const isHub = marketingHubKeys.some((key) => route.path === `/${key}`);
      const priority = route.path === "/" ? "1.0" : route.path === "/blog" || isHub ? "0.9" : route.type === "article" ? "0.85" : "0.8";
      const changefreq = route.path === "/blog" ? "daily" : route.type === "article" ? "monthly" : "monthly";
      const img = route.type === "article" && route.image
        ? `\n    <image:image><image:loc>${esc(imageUrl(route.image))}</image:loc><image:title>${esc(route.h1 || route.title)}</image:title></image:image>`
        : "";
      return `  <url>
    <loc>${loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>${img}
  </url>`;
    })
    .join("\n\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${entries}
</urlset>
`;
}

async function main() {
  const indexHtml = await readFile(path.join(dist, "index.html"), "utf8");
  const posts = await getBlogPosts();

  const blogLinks = posts.map((post) => ({ href: `/blog/${post.slug}`, label: post.title }));
  const routes = staticRoutes.map((route) => {
    const vertical = Object.values(verticalLandingPages).find(page => route.path === '/settori/' + page.slug);
    if (vertical) return {
      ...route, editorialContent: verticalLandingHtml(vertical), faqs: vertical.faq,
      links: vertical.related,
      jsonLd: [organizationSchema(), websiteSchema(),
        breadcrumbSchema([{name: 'Home', url: siteUrl}, {name: vertical.eyebrow, url: canonicalFor(route.path)}]),
        {'@context': 'https://schema.org', '@type': 'Service', name: vertical.title,
          description: vertical.description, url: canonicalFor(route.path),
          provider: {'@type': 'Organization', name: 'Marketing Edile', url: siteUrl}},
        faqPageSchema(vertical.faq)],
    };
    if ([seoConsulting.path, "/servizi", "/blog", "/", "/ecosistema/edilizia-in-cloud", "/ecosistema/gestionale-edilizia", "/ecosistema/crm-preventivi-cantieri"].includes(route.path)) {
      route = { ...route, lastmod: [seoConsulting.path, "/"].includes(route.path) ? "2026-12-25" : "2026-10-24" };
    }
    if (route.path === seoConsulting.path) return { ...route, jsonLd: [
      organizationSchema(), websiteSchema(), faqPageSchema(seoConsulting.faqs),
      { "@context": "https://schema.org", "@type": "Service", name: route.title, url: siteUrl + route.path, description: route.description, provider: { "@type": "Organization", name: "Marketing Edile", url: siteUrl } }
    ] };
    if (route.path === "/servizi") return { ...route, lastmod: "2026-11-18", links: seoConsulting.links.filter(link => link.href !== "/servizi").concat({ href: seoConsulting.path, label: seoConsulting.title }) };
    if (route.path === "/blog") return { ...route, links: blogLinks, lastmod: posts.map(post => slugDate(post.updatedAt || post.publishedAt)).sort().at(-1) };
    if (route.path === "/") {
      return {
        ...route,
        faqs: homeFaqs,
        links: [
          { href: "/marketing-serramenti", label: "Agenzia marketing serramenti" },
          { href: "/marketing-fotovoltaico", label: "Agenzia marketing fotovoltaico" },
          { href: "/marketing-edilizia", label: "Agenzia marketing edilizia" },
          { href: "/servizi", label: "Servizi di marketing per imprese edili" },
          { href: "/prezzi", label: "Prezzi: marketing a percentuale" },
          { href: "/casi-studio", label: "Casi studio e risultati reali" },
          { href: "/settori/serramenti", label: "Marketing per serramentisti" },
          { href: "/settori/ristrutturazioni", label: "Marketing ristrutturazioni" },
          { href: "/settori/fotovoltaico", label: "Marketing fotovoltaico" },
          { href: "/blog", label: "Blog: strategie di marketing edile" },
          { href: "/fissa-appuntamento", label: "Fissa un appuntamento con Marketing Edile" },
        ],
        jsonLd: [organizationSchema(), websiteSchema(), faqPageSchema(homeFaqs)],
      };
    }
    const pf = getPageFaq(route.path);
    if (pf) {
      const links = route.links || [
        { href: "/servizi", label: "Servizi di marketing edile" },
        { href: "/casi-studio", label: "Casi studio e risultati reali" },
        { href: "/prezzi", label: "Prezzi a percentuale" },
        { href: "/contattaci", label: "Richiedi una valutazione gratuita" },
        { href: "/blog", label: "Blog marketing edile" },
      ];
      return { ...route, faqs: pf.faqs, intro: pf.intro, links };
    }
    return route;
  });

  // HUB verticali (silo hub & spoke): body ricco + FAQPage, priorità alta in sitemap.
  for (const hub of Object.values(marketingHubs)) {
    const hubUrl = `${siteUrl}/${hub.slug}`;
    routes.push({
      path: `/${hub.slug}`,
      title: hub.title,
      description: hub.description,
      keywords: hub.keywords,
      h1: hub.h1,
      intro: `${hub.answer} ${hub.entityPhrase} ${hub.intro} ${hub.citable}`,
      sections: hub.sections,
      faqs: hub.faqs,
      links: [...hub.spokes, hub.sectorLink, { href: "/contattaci", label: "Richiedi una valutazione gratuita" }],
      jsonLd: [
        organizationSchema(),
        faqPageSchema(hub.faqs),
        breadcrumbSchema([
          { name: "Home", url: siteUrl },
          { name: hub.title, url: hubUrl },
        ]),
      ],
    });
  }

  for (const post of posts) {
    routes.push({
      path: `/blog/${post.slug}`,
      title: post.seoTitle || post.title,
      description: post.seoDescription || post.excerpt,
      keywords: post.tags,
      h1: post.title,
      image: post.cover,
      type: "article",
      publishedAt: post.publishedAt,
      updatedAt: post.updatedAt,
      tags: post.tags,
      articleContent: post.content,
      relatedPosts: selectRelatedPosts(posts, post),
      jsonLd: [
        organizationSchema(),
        articleSchema(post),
        breadcrumbSchema([
          { name: "Home", url: siteUrl },
          { name: "Blog", url: `${siteUrl}/blog` },
          { name: post.title, url: `${siteUrl}/blog/${post.slug}` },
        ]),
        ...((post.faqs)
          ? [faqPageSchema(post.faqs)]
          : []),
      ],
    });
  }

  for (const route of routes) {
    if (route.path.startsWith("/ecosistema/")) {
      const page = ediliziaCloudPages[route.path.split("/").pop()];
      if (page) {
        route.intro = page.lead;
        route.sections = page.sections;
        route.faqs = ediliziaCloudFaqs;
        route.links = [{ href: "/servizi", label: "Servizi di Marketing Edile" }, ...Object.values(ediliziaCloudPages).filter(p => p.slug !== page.slug).map(p => ({ href: `/ecosistema/${p.slug}`, label: p.h1 })), ...(page.modules || []).map(m => ({ href: m.href, label: m.title })), ...(page.officialLinks || []).map(l => ({ href: l.href, label: l.name }))];
        route.jsonLd = [...(route.jsonLd || []), faqPageSchema(ediliziaCloudFaqs)];
      }
    }
    await writeRoute(indexHtml, route);
    if (route.image) await maybeCopyCover(route.image);
  }

  await writeNotFound(dist, indexHtml, "Marketing Edile");
  await writeFile(path.join(dist, "sitemap.xml"), sitemapXml(routes));
  console.log(`SEO prerender complete: ${routes.length} routes, ${posts.length} blog posts.`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
