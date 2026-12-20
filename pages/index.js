import Head from "next/head";
import Hero from "../components/Hero";
import TrustStrip from "../components/TrustStrip";
import Solutions from "../components/Solutions";
import Cases from "../components/Cases";
import QuizTeaser from "../components/QuizTeaser";
import FeatureBand from "../components/FeatureBand";
import Method from "../components/Method";
import AllPlans from "../components/AllPlans";
import Faq from "../components/Faq";
import ContactSection from "../components/ContactSection";

export default function Home() {
  return (
    <div>
      <Head>
        <title>Web Makers - IA para Pequenas e Médias Empresas em Mogi Guaçu</title>
        <meta
          name="description"
          content="Coloque a IA para trabalhar no seu negócio. Um engenheiro de IA de Mogi Guaçu vai até a sua empresa e tira o trabalho repetitivo da sua equipe: atendimento no WhatsApp, Instagram, sistemas integrados. Diagnóstico grátis."
        />
        <link rel="icon" href="/assets/wm-circle.png" />
      </Head>
      <Hero />
      <TrustStrip />
      <Solutions />
      <QuizTeaser />
      <Cases />
      <FeatureBand />
      <Method />
      <AllPlans />
      <Faq />
      <ContactSection />
    </div>
  );
}
