/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ClubSection } from './components/ClubSection';
import { ClubAudienceSection } from './components/ClubAudienceSection';
import { ClubContentsSection } from './components/ClubContentsSection';
import { ClubDevelopmentSection } from './components/ClubDevelopmentSection';
import { MoreThanCourseSection } from './components/MoreThanCourseSection';
import { ClubDifferentialsSection } from './components/ClubDifferentialsSection';
import { CoursesSection } from './components/CoursesSection';
import { AboutSection } from './components/AboutSection';
import { ShowcaseSection } from './components/ShowcaseSection';
import { KiwifyCheckoutBanner } from './components/KiwifyCheckoutBanner';
import { HowItWorksSection } from './components/HowItWorksSection';
import { PlansSection } from './components/PlansSection';
import { PlanComparisonSection } from './components/PlanComparisonSection';
import { SecurityTrustSection } from './components/SecurityTrustSection';
import { FaqSection } from './components/FaqSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { ContactSection } from './components/ContactSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedInterest, setSelectedInterest] = useState<string>('Canto & Expressão Vocal');

  const scrollToContact = (customInterest?: string) => {
    if (customInterest) {
      setSelectedInterest(customInterest);
    }
    const element = document.getElementById('contato');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0F172A] text-slate-100 flex flex-col font-sans selection:bg-[#E31837] selection:text-white">
      {/* Navigation Header */}
      <Navbar onContactClick={() => scrollToContact()} />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* 1. Início (Hero) - Com Vocalista Banda Nave Som e CTA Kiwify */}
        <Hero onContactClick={() => scrollToContact('Canto & Expressão Vocal')} />

        {/* 2. O Que É o Club? - Cante com Confiança Club */}
        <ClubSection />

        {/* 3. Para Quem É o Club? - 4 Perfis */}
        <ClubAudienceSection />

        {/* 4. O Que Existe Dentro do Club? - START, PRO, Comunicação, Construindo Violonistas (Prévia) & Novos Materiais */}
        <ClubContentsSection />

        {/* 5. O Que Você Pode Desenvolver? - 4 Categorias */}
        <ClubDevelopmentSection />

        {/* 6. Mais do Que um Curso - Ambiente Contínuo */}
        <MoreThanCourseSection />

        {/* 7. Diferenciais do Club */}
        <ClubDifferentialsSection />

        {/* 8. Cursos & Módulos do Método */}
        <CoursesSection onSelectCourse={(course) => scrollToContact(course)} />

        {/* 9. Sobre o Criador - Jessel Souza (Nave Som) */}
        <AboutSection />

        {/* 10. Apresentações, Estúdio & Ferramenta de Afinação */}
        <ShowcaseSection onContactClick={() => scrollToContact('Aulas Práticas no Estúdio')} />

        {/* 11. Destaque de Inscrição Oficial Kiwify */}
        <KiwifyCheckoutBanner />

        {/* 11. Como Funciona? - 4 Passos */}
        <HowItWorksSection />

        {/* 14. Planos de Estudo & Matrícula Direta */}
        <PlansSection onSelectPlan={(plan) => scrollToContact(`Plano: ${plan}`)} />

        {/* 15. Comparação dos Planos */}
        <PlanComparisonSection onSelectPlan={(plan) => scrollToContact(`Plano: ${plan}`)} />

        {/* 16. Segurança e Confiança */}
        <SecurityTrustSection />

        {/* 17. Perguntas Frequentes (Accordion) */}
        <FaqSection />

        {/* 18. CTA Final */}
        <FinalCtaSection onSelectPlan={(plan) => scrollToContact(`Plano: ${plan}`)} />

        {/* 19. Contato com Formulário & WhatsApp */}
        <ContactSection selectedInterest={selectedInterest} />
      </main>

      {/* Floating WhatsApp Action Button */}
      <FloatingWhatsApp />

      {/* Footer */}
      <Footer />
      </div>
    </MotionConfig>
  );
}
