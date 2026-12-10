import { Music, Sparkles, Check, ArrowUpRight, BookOpen } from 'lucide-react';
import { EXISTING_KIWIFY_CHECKOUT_URL } from '../config/pricing';
import { trackInitiateCheckout } from '../utils/pixel';
import startBannerImg from '../assets/images/cante_start_wide_1796240545877.jpg';

interface CoursesSectionProps {
  onSelectCourse: (courseName: string) => void;
}

export const CoursesSection: React.FC<CoursesSectionProps> = ({ onSelectCourse }) => {
  const kiwifyUrl = EXISTING_KIWIFY_CHECKOUT_URL;

  return (
    <section id="cursos" className="py-24 sm:py-32 bg-[#0F172A] relative">
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        
        {/* Section Header: Centralized, minimal, big typography */}
        <div className="max-w-2xl mx-auto text-center mb-16 sm:mb-20">
          <div className="text-xs font-semibold tracking-widest uppercase text-[#E31837] mb-3">
            Método Cante com Confiança
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white font-display leading-tight mb-4">
            Pilares do Seu Aprendizado Vocal
          </h2>
          <p className="text-base sm:text-lg text-slate-400 font-normal">
            Aulas passo a passo, exercícios práticos e materiais de apoio com Jessel Souza.
          </p>
        </div>

        {/* Feature 1: Asymmetric Marquee Card - Cante com Confiança START */}
        <div className="rounded-3xl border border-white/10 bg-slate-900/80 overflow-hidden shadow-2xl mb-12 hover:border-[#E31837]/40 transition-colors">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Real Course Poster Image (7 cols) */}
            <div className="lg:col-span-7 p-4 sm:p-6 lg:p-8 bg-slate-950/60 flex items-center justify-center">
              <div className="relative w-full aspect-video rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-[#120D0B]">
                <img
                  src={startBannerImg}
                  alt="Curso Cante com Confiança START por Jessel Souza"
                  className="w-full h-full object-cover object-center"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Content (5 cols) */}
            <div className="lg:col-span-5 p-8 sm:p-12 flex flex-col justify-between">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#E31837] block mb-2">
                  Seu Primeiro Passo
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-white font-display mb-4">
                  Cante com Confiança START
                </h3>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
                  Seu primeiro passo para uma voz mais livre. Descubra seu timbre autêntico sem esforço na garganta, com apoio respiratório, exercícios de afinação e acompanhamento completo.
                </p>

                <ul className="space-y-3 mb-8 text-sm text-slate-300">
                  <li className="flex items-center gap-3">
                    <span className="w-5 h-5 rounded-full bg-[#E31837]/15 flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 text-[#E31837]" />
                    </span>
                    <span>Aulas passo a passo e didática direta</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-5 h-5 rounded-full bg-[#E31837]/15 flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 text-[#E31837]" />
                    </span>
                    <span>Exercícios práticos diários para sua voz</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-5 h-5 rounded-full bg-[#E31837]/15 flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 text-[#E31837]" />
                    </span>
                    <span>Materiais de apoio e metodologia comprovada</span>
                  </li>
                </ul>
              </div>

              <div>
                <a
                  href={kiwifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackInitiateCheckout()}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-white bg-[#E31837] hover:bg-[#c4122d] rounded-xl shadow-lg shadow-[#E31837]/20 transition-all transform hover:-translate-y-0.5"
                >
                  <span>Inscreva-se Aqui</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Asymmetric 3 Cards: Pilares com fotos reais */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          
          {/* Card 1: Palco & Banda ao Vivo */}
          <div className="group rounded-2xl border border-white/10 bg-slate-900/60 p-6 sm:p-7 flex flex-col justify-between hover:border-[#E31837]/40 transition-all hover:bg-slate-900/90">
            <div>
              <div className="h-72 sm:h-80 rounded-xl overflow-hidden mb-6 relative bg-slate-950">
                <img
                  src="/assets/aistudio/image_2a10d812.png"
                  alt="Jessel Souza no palco cantando ao vivo com a banda"
                  className="w-full h-full object-cover object-[center_42%] group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/90 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 text-xs font-medium text-slate-200 flex items-center gap-1.5">
                  <Music className="w-3.5 h-3.5 text-[#E31837]" />
                  Presença & Banda
                </span>
              </div>
              <h3 className="text-xl font-bold text-white font-display mb-2">
                Performance ao Vivo
              </h3>
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-6">
                Aprenda a cantar no ritmo e volume corretos com banda, microfonação de palco e controle de dinâmicas.
              </p>
            </div>
            <a
              href={kiwifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackInitiateCheckout()}
              className="text-xs font-semibold text-slate-200 group-hover:text-[#E31837] flex items-center gap-1.5 transition-colors pt-2 border-t border-white/5"
            >
              <span>Inscreva-se Aqui</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Card 2: Interpretação & Conexão */}
          <div className="group rounded-2xl border border-white/10 bg-slate-900/60 p-6 sm:p-7 flex flex-col justify-between hover:border-[#E31837]/40 transition-all hover:bg-slate-900/90">
            <div>
              <div className="h-72 sm:h-80 rounded-xl overflow-hidden mb-6 relative bg-slate-950">
                <img
                  src="/assets/aistudio/image_369227e9.png"
                  alt="Jessel Souza conectando com o público e cantando"
                  className="w-full h-full object-cover object-[center_30%] group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/90 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 text-xs font-medium text-slate-200 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#E31837]" />
                  Expressão & Emoção
                </span>
              </div>
              <h3 className="text-xl font-bold text-white font-display mb-2">
                Interpretação e Voz
              </h3>
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-6">
                Conecte-se com quem te ouve. Coloque sentimento e emoção nas canções, vencendo a timidez e o medo de errar.
              </p>
            </div>
            <a
              href={kiwifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackInitiateCheckout()}
              className="text-xs font-semibold text-slate-200 group-hover:text-[#E31837] flex items-center gap-1.5 transition-colors pt-2 border-t border-white/5"
            >
              <span>Inscreva-se Aqui</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Card 3: Materiais Complementares */}
          <div className="group rounded-2xl border border-white/10 bg-slate-900/60 p-6 sm:p-7 flex flex-col justify-between hover:border-[#E31837]/40 transition-all hover:bg-slate-900/90">
            <div>
              <div className="h-72 sm:h-80 rounded-xl overflow-hidden mb-6 relative bg-[#08090C] flex items-center justify-center">
                <img
                  src="/assets/aistudio/image_c0a28d01.png"
                  alt="Materiais complementares do curso Cante com Confiança"
                  className="w-full h-full object-contain object-center group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/90 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 text-xs font-medium text-slate-200 flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-[#E31837]" />
                  Conteúdo Extra
                </span>
              </div>
              <h3 className="text-xl font-bold text-white font-display mb-2">
                Materiais Complementares
              </h3>
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-6">
                Áudios de treino diário, guias de rotina vocal e suporte para potencializar cada etapa da sua evolução musical.
              </p>
            </div>
            <a
              href={kiwifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackInitiateCheckout()}
              className="text-xs font-semibold text-slate-200 group-hover:text-[#E31837] flex items-center gap-1.5 transition-colors pt-2 border-t border-white/5"
            >
              <span>Inscreva-se Aqui</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

        </div>

      </div>
    </section>
  );
};
