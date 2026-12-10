import React, { useState } from 'react';
import { ChevronDown, MessageSquare } from 'lucide-react';
import { Reveal } from './Reveal';

type FaqTopic = 'todas' | 'club' | 'conteudos' | 'planos';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
  topic: Exclude<FaqTopic, 'todas'>;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'o-que-e-club',
    question: 'O que é o Cante com Confiança Club?',
    answer:
      'É um ambiente online de aprendizado contínuo voltado ao desenvolvimento vocal, canto, técnica e comunicação, reunindo diferentes conteúdos em um único lugar.',
    topic: 'club',
  },
  {
    id: 'quem-pode-participar',
    question: 'Quem pode participar?',
    answer:
      'Qualquer pessoa que queira aprender a cantar, conhecer melhor a própria voz, ganhar confiança ou continuar evoluindo no canto e na expressão vocal.',
    topic: 'club',
  },
  {
    id: 'preciso-saber-cantar',
    question: 'Preciso saber cantar para entrar?',
    answer:
      'Não. Você não precisa ter experiência prévia para participar, pois o Club reúne conteúdos estruturados desde os fundamentos iniciais.',
    topic: 'club',
  },
  {
    id: 'indicado-iniciantes',
    question: 'O Club é indicado para iniciantes?',
    answer:
      'Sim. Para quem está começando, o Club oferece uma base clara para trabalhar postura, respiração, afinação e segurança passo a passo.',
    topic: 'club',
  },
  {
    id: 'ja-canto-serve',
    question: 'Já canto. O Club também serve para mim?',
    answer:
      'Sim. Quem já canta encontra conteúdos para aprimorar a técnica, melhorar a afinação, desenvolver mais controle vocal e continuar evoluindo.',
    topic: 'club',
  },
  {
    id: 'o-que-esta-incluido',
    question: 'O que está incluído no Club?',
    answer:
      'Estão incluídos o Cante com Confiança START, o Cante com Confiança PRO, conteúdos de comunicação, uma prévia de Construindo Violonistas (em parceria com Tiago Carmo) e novos materiais adicionados ao Club.',
    topic: 'conteudos',
  },
  {
    id: 'start-incluido',
    question: 'O START está incluído?',
    answer:
      'Sim. O Cante com Confiança START faz parte do Club como base para quem deseja começar ou fortalecer seu desenvolvimento vocal.',
    topic: 'conteudos',
  },
  {
    id: 'pro-incluido',
    question: 'O PRO está incluído?',
    answer:
      'Sim. O Cante com Confiança PRO também está disponível dentro do Club para aprofundamento e evolução contínua das habilidades vocais.',
    topic: 'conteudos',
  },
  {
    id: 'curso-violao-incluido',
    question: 'O curso de violão está incluído?',
    answer:
      'O Club disponibiliza uma prévia do curso Construindo Violonistas, em parceria com Tiago Carmo. O curso completo de violão não está incluído na assinatura do Club.',
    topic: 'conteudos',
  },
  {
    id: 'estudar-pelo-celular',
    question: 'Posso estudar pelo celular?',
    answer:
      'Sim. Como o acesso é online pela plataforma, você pode assistir às aulas pelo celular, tablet ou computador com conexão à internet.',
    topic: 'planos',
  },
  {
    id: 'como-recebo-acesso',
    question: 'Como recebo meu acesso?',
    answer:
      'Após a confirmação do pagamento na plataforma Kiwify, seus dados de entrada são enviados para você acessar o ambiente online do Club.',
    topic: 'planos',
  },
  {
    id: 'quando-posso-comecar',
    question: 'Quando posso começar?',
    answer:
      'Assim que sua inscrição for confirmada e o acesso liberado pela plataforma, você já pode entrar no ambiente e iniciar seus estudos.',
    topic: 'planos',
  },
  {
    id: 'como-funciona-mensal',
    question: 'Como funciona o plano mensal?',
    answer:
      'No Plano Mensal (R$ 39,90 por mês), o pagamento é feito mês a mês e você mantém acesso ao Club enquanto sua assinatura estiver ativa.',
    topic: 'planos',
  },
  {
    id: 'como-funciona-anual',
    question: 'Como funciona o plano anual?',
    answer:
      'No Plano Anual, você garante 12 meses de acesso ao Club mediante pagamento anual de R$ 390,00 por ano (equivalente a R$ 32,50 por mês), garantindo uma economia de R$ 88 em relação ao plano mensal.',
    topic: 'planos',
  },
  {
    id: 'quanto-tempo-acesso',
    question: 'Por quanto tempo tenho acesso?',
    answer:
      'O tempo de acesso acompanha o plano escolhido: mês a mês no Plano Mensal (enquanto estiver ativo) ou por 12 meses no Plano Anual.',
    topic: 'planos',
  },
  {
    id: 'assistir-novamente',
    question: 'Posso assistir às aulas novamente?',
    answer:
      'Sim. Enquanto sua assinatura estiver ativa dentro do período contratado, você pode acessar os conteúdos e rever as aulas sempre que precisar.',
    topic: 'conteudos',
  },
];

const TOPIC_FILTERS: { id: FaqTopic; label: string }[] = [
  { id: 'todas', label: 'Todas (16)' },
  { id: 'club', label: 'Sobre o Club' },
  { id: 'conteudos', label: 'Conteúdos' },
  { id: 'planos', label: 'Planos & Acesso' },
];

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);
  const [activeTopic, setActiveTopic] = useState<FaqTopic>('todas');

  const visibleItems =
    activeTopic === 'todas'
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((item) => item.topic === activeTopic);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="py-24 sm:py-32 bg-[#0F172A] relative border-t border-white/5"
    >
      <div className="max-w-4xl mx-auto px-6 sm:px-8 relative z-10">
        <Reveal>
          <div className="text-center mb-10 sm:mb-12">
            <div className="text-xs font-semibold tracking-widest uppercase text-[#E31837] mb-3">
              Perguntas Frequentes
            </div>
            <h2
              id="faq-heading"
              className="text-3xl sm:text-5xl font-bold tracking-tight text-white font-display leading-tight text-balance mb-4"
            >
              Tire suas dúvidas antes de entrar.
            </h2>
            <p className="text-sm sm:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
              Respostas diretas sobre o funcionamento do Cante com Confiança Club, conteúdos
              incluídos e planos de assinatura.
            </p>
          </div>
        </Reveal>

        {/* Clean rectangular topic tabs (zero-pill compliance) */}
        <div
          role="tablist"
          aria-label="Filtrar perguntas por tema"
          className="flex flex-wrap items-center justify-center gap-2 mb-8 sm:mb-10"
        >
          {TOPIC_FILTERS.map((filter) => {
            const isActive = activeTopic === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setActiveTopic(filter.id);
                  const first =
                    filter.id === 'todas'
                      ? FAQ_ITEMS[0]
                      : FAQ_ITEMS.find((i) => i.topic === filter.id);
                  if (first) setOpenId(first.id);
                }}
                className={`px-4 py-2 rounded-lg text-xs font-semibold border transition-all ${
                  isActive
                    ? 'bg-[#E31837] text-white border-[#E31837]'
                    : 'bg-slate-900/70 text-slate-300 border-white/10 hover:text-white hover:border-white/20'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        {/* Accordion List */}
        <div className="space-y-3">
          {visibleItems.map((item, idx) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;

            return (
              <div
                key={item.id}
                className={`rounded-2xl border transition-colors ${
                  isOpen
                    ? 'border-[#E31837]/45 bg-slate-900/90'
                    : 'border-white/10 bg-slate-900/55 hover:border-white/20'
                }`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 min-h-[56px]"
                  >
                    <span className="flex items-center gap-3.5 min-w-0">
                      <span className="text-xs font-semibold text-slate-500 tabular-nums shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="text-sm sm:text-base font-semibold text-white font-display leading-snug">
                        {item.question}
                      </span>
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#E31837]' : 'text-slate-400'
                      }`}
                    />
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className={isOpen ? 'px-5 sm:px-6 pb-5 pt-0 pl-12 sm:pl-14' : 'hidden'}
                >
                  <p className="text-sm text-slate-300 leading-relaxed">{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Direct support note */}
        <div className="mt-10 rounded-2xl border border-white/10 bg-slate-900/50 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="text-xs sm:text-sm text-slate-300">
            Ficou alguma dúvida específica sobre o Club? Fale diretamente pelo WhatsApp.
          </div>
          <a
            href="#contato"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 text-xs font-semibold text-white whitespace-nowrap transition-colors"
          >
            <MessageSquare className="w-3.5 h-3.5 text-[#E31837]" />
            <span>Ir para contato</span>
          </a>
        </div>
      </div>
    </section>
  );
};
