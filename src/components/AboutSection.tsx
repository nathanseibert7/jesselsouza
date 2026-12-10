import React from 'react';
import { GraduationCap, Brain, Stethoscope, Instagram, ExternalLink, Sparkles } from 'lucide-react';
import { EXISTING_KIWIFY_CHECKOUT_URL } from '../config/pricing';
import { trackInitiateCheckout } from '../utils/pixel';

interface AcademicCredential {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
}

const ACADEMIC_CREDENTIALS: AcademicCredential[] = [
  {
    title: 'Licenciatura em Música',
    subtitle:
      'Formação acadêmica em Música com base pedagógica voltada ao ensino estruturado do canto.',
    icon: <GraduationCap className="w-5 h-5" />,
  },
  {
    title: 'Pós-graduado em Música e Cognição',
    subtitle:
      'Especialização dedicada à compreensão da percepção musical, memória e desenvolvimento da escuta.',
    icon: <Brain className="w-5 h-5" />,
  },
  {
    title: 'Graduando em Fonoaudiologia',
    subtitle:
      'Formação em andamento voltada à anatomia, saúde e consciência fisiológica da voz.',
    icon: <Stethoscope className="w-5 h-5" />,
  },
];

export const AboutSection: React.FC = () => {
  const kiwifyUrl = EXISTING_KIWIFY_CHECKOUT_URL;

  return (
    <section id="sobre" className="py-24 sm:py-32 bg-[#0F172A] relative border-t border-white/5">
      {/* Ambient gradient */}
      <div
        className="absolute top-1/2 left-0 w-80 h-80 bg-[#E31837]/10 rounded-full blur-[130px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Authentic Instructor Portrait (5 cols) */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div
                className="absolute -inset-2 bg-gradient-to-b from-[#E31837]/30 to-transparent rounded-3xl blur-xl opacity-60"
                aria-hidden="true"
              />
              <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-slate-900 shadow-2xl">
                <img
                  src="/assets/aistudio/image_dd5fe059.png"
                  alt="Jessel Souza, criador do Cante com Confiança"
                  className="w-full h-[480px] sm:h-[540px] object-cover object-center"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/20 to-transparent pointer-events-none" />

                <div className="absolute bottom-6 left-6 right-6">
                  <span className="text-[#E31837] text-xs font-semibold tracking-wider uppercase block mb-1">
                    Formação em Música &amp; Voz
                  </span>
                  <div className="text-xl font-bold text-white font-display">
                    Jessel Souza
                  </div>
                  <p className="text-xs text-slate-200 mt-1 mb-3 leading-relaxed">
                    Licenciatura em Música · Pós-graduado em Música e Cognição · Graduando em
                    Fonoaudiologia
                  </p>

                  {/* Instagram Button */}
                  <a
                    href="https://www.instagram.com/jesselsouza/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold backdrop-blur-md transition-all border border-white/15"
                  >
                    <Instagram className="w-3.5 h-3.5 text-[#E31837]" />
                    <span>Seguir @jesselsouza</span>
                    <ExternalLink className="w-3 h-3 text-slate-400" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Bio + Academic Focus (7 cols) */}
          <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col justify-center">
            <div className="text-xs font-semibold tracking-widest uppercase text-[#E31837] mb-3">
              Sobre o Criador · Formação &amp; Trajetória
            </div>

            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white font-display leading-tight text-balance mb-6">
              Por trás do Cante com Confiança.
            </h2>

            <p className="text-base sm:text-lg text-slate-200 font-normal leading-relaxed mb-4">
              O Cante com Confiança nasceu da paixão pela música e pelo desenvolvimento vocal. A
              proposta é ajudar pessoas a conhecerem melhor sua voz, desenvolverem suas habilidades e
              encontrarem mais confiança para cantar e se expressar.
            </p>

            <p className="text-sm sm:text-base text-slate-300 font-normal leading-relaxed mb-8">
              Idealizado por <strong className="text-white">Jessel Souza</strong> — formado em{' '}
              <strong className="text-white">Música (Licenciatura)</strong>,{' '}
              <strong className="text-white">pós-graduado em Música e Cognição</strong>,{' '}
              <strong className="text-white">graduando em Fonoaudiologia</strong> e vocalista da
              Banda Nave Som — o Club une estudo acadêmico da voz, pedagogia musical e vivência
              prática para conduzir sua evolução com clareza.
            </p>

            {/* 3 Academic Credentials Highlight */}
            <div className="space-y-4 pt-5 border-t border-white/10 mb-8">
              <div className="text-xs font-semibold uppercase tracking-widest text-slate-400">
                Formação Acadêmica
              </div>

              {ACADEMIC_CREDENTIALS.map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-4 rounded-2xl border border-white/10 bg-slate-900/60 p-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#E31837]/15 border border-[#E31837]/30 flex items-center justify-center shrink-0 text-[#E31837]">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white font-display mb-1">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Action link */}
            <div>
              <a
                href={kiwifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackInitiateCheckout()}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm text-white bg-[#E31837] hover:bg-[#c4122d] shadow-lg shadow-[#E31837]/30 transition-all transform hover:-translate-y-0.5"
              >
                <Sparkles className="w-4 h-4" />
                <span>Quero ser aluno de Jessel Souza</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
