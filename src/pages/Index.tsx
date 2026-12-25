import { PriorityPaths } from "@/components/PriorityPaths";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AgencyProblemsSection from "@/components/AgencyProblemsSection";
import FakeStrategySection from "@/components/FakeStrategySection";
import EmptyPromisesSection from "@/components/EmptyPromisesSection";
import UncomfortableQuestionSection from "@/components/UncomfortableQuestionSection";
import DifferentialSection from "@/components/DifferentialSection";
import MethodSection from "@/components/MethodSection";
import StatsSection from "@/components/StatsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import WhatWeDoSection from "@/components/WhatWeDoSection";
import FunzioniVive from "@/components/vivo/FunzioniVive";
import LavagnaFlusso from "@/components/vivo/LavagnaFlusso";
import ServicesSection from "@/components/ServicesSection";
import ComparisonSection from "@/components/ComparisonSection";
import PricingSection from "@/components/PricingSection";
import GuaranteeSection from "@/components/GuaranteeSection";
import ForWhoSection from "@/components/ForWhoSection";
import FAQSection from "@/components/FAQSection";
import FinalCTASection from "@/components/FinalCTASection";
import Footer from "@/components/Footer";
import { SEOHead } from "@/components/SEOHead";
import { siteConfig, generateOrganizationSchema, generateLocalBusinessSchema, generateWebSiteSchema, generateFAQSchema } from "@/lib/seo";
import { homeFaqs } from "@/data/homeFaqs.js";
import SistemaInDirettaSection from "@/components/SistemaInDirettaSection";

const Index = () => {
  const location = useLocation();

  // Handle hash scroll on navigation from other pages
  useEffect(() => {
    const hash = location.hash;
    if (hash) {
      setTimeout(() => {
        const element = document.getElementById(hash.slice(1));
        if (element) {
          const offset = 80;
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - offset;
          window.scrollTo({
            top: offsetPosition,
            behavior: "smooth",
          });
        }
      }, 100);
    }
  }, [location.hash]);

  const schemas = [
    generateOrganizationSchema(),
    generateLocalBusinessSchema(),
    generateWebSiteSchema(),
    generateFAQSchema(homeFaqs)
  ];

  return (
    <>
      <SEOHead
        title="Marketing per imprese edili e serramentisti"
        description="Dalla richiesta di preventivo al contratto. Scopri come Marketing Edile organizza campagne, qualificazione dei contatti e sopralluoghi per imprese edili e serramentisti."
        keywords={siteConfig.pageKeywords.home}
        url={siteConfig.url}
        jsonLd={schemas}
      />
      <Navbar />
      <main className="overflow-hidden">
        <HeroSection />
        <AgencyProblemsSection />
        <FakeStrategySection />
        <EmptyPromisesSection />
        <UncomfortableQuestionSection />
        <DifferentialSection />
        <SistemaInDirettaSection />
        <section className="mx-auto max-w-3xl px-6 py-10" aria-labelledby="esempio-operativo">
              <h2 id="esempio-operativo" className="text-2xl font-bold leading-tight">Marketing per imprese edili. Quanto costa un lavoro firmato?</h2>
              <p className="my-4 leading-relaxed">Esempio illustrativo. Due campagne per ristrutturazioni spendono 1.200 € ciascuna. La prima genera 60 richieste e un contratto. La seconda porta 24 richieste e tre contratti. Il contatto costa rispettivamente 20 e 50 €, ma per acquisire un lavoro spendi 1.200 € nel primo caso e 400 € nel secondo.</p><p className="my-4 leading-relaxed">Per fare lo stesso confronto in azienda, segna la provenienza di ogni richiesta e seguila fino a sopralluogo, preventivo e firma. Confronta gruppi di contatti che hanno avuto lo stesso tempo per decidere e verifica il margine dei lavori acquisiti prima di aumentare la spesa.</p>
              <h3 className="mt-6 text-xl font-bold">Dalla richiesta di preventivo al sopralluogo</h3><p className="my-4 leading-relaxed">Per una ristrutturazione, chiedi subito comune, tipo di intervento e data prevista di inizio. Se il lavoro rientra nella zona e nei servizi coperti, assegna la richiamata a una persona e fissa il prossimo passo. A fine settimana verifica quali sopralluoghi hanno prodotto un preventivo e quali richieste attendono ancora una risposta.</p><p className="my-4"><a className="font-semibold underline underline-offset-4" href="/consulenza-seo-imprese-edili">Consulenza SEO per imprese edili e serramentisti</a></p><a className="font-semibold underline underline-offset-4" href="/contattaci">Valuta con noi le tue campagne</a>
            </section>
            <MethodSection />
        <StatsSection />
        <TestimonialsSection />
        <WhatWeDoSection />
        <FunzioniVive />
        <LavagnaFlusso />
        <ServicesSection />
        <PriorityPaths />
        <ComparisonSection />
        <PricingSection />
        <GuaranteeSection />
        <ForWhoSection />
        <FAQSection />
        <FinalCTASection />
        <Footer />
      </main>
    </>
  );
};

export default Index;
