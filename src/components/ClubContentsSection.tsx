import React from 'react';
import {
  Mic2,
  Award,
  MessageSquare,
  Music,
  FolderPlus,
  ArrowUpRight,
  Info,
} from 'lucide-react';
import { EXISTING_KIWIFY_CHECKOUT_URL } from '../config/pricing';
import { trackInitiateCheckout } from '../utils/pixel';
import startBannerImg from '../assets/images/cante_start_wide_1796240545877.jpg';

export const ClubContentsSection: React.FC = () => {
  const kiwifyUrl = EXISTING_KIWIFY_CHECKOUT_URL;

  return (
    <section
      id="dentro-do-club"
      aria-labelledby="club-contents-heading"
      className="py-24 sm:py-32 bg-[#0F172A] relative border-t border-white/5"
    >
      {/* Ambient crimson glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[560px] h-[300px] bg-[#E31837]/10 rounded-full blur-[150px]" />
      </div>

      <div className="max-w-6xl mx-auto px-6 sm:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 sm:mb-20">
          <div className="text-xs font-semibold tracking-widest uppercase text-[#E31837] mb-3">
            O Que Existe Dentro do Club?
          </div>
          <h2
            id="club-contents-heading"
            className="text-3xl sm:text-5xl font-bold tracking-tight text-white font-display leading-tight text-balance mb-4"
          >
            Tudo o que faz parte da sua experiência no Club.
          </h2>
          <p className="text-base sm:text-lg text-slate-400 font-normal leading-relaxed">
            Conteúdos organizados para construir sua base vocal, aprofundar sua técnica, fortalecer
            sua comunicação e expandir seus horizontes musicais.
          </p>
        </div>

        {/* Row 1: Flagship Vocal Tracks (START & PRO) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mb-6 sm:mb-8 items-stretch">
          {/* 1. Cante com Confiança START */}
          <article className="group rounded-3xl border border-white/10 bg-slate-900/75 hover:border-[#E31837]/40 overflow-hidden flex flex-col justify-between transition-all glow-card">
            <div>
              <div className="relative aspect-video bg-[#080C16] border-b border-white/5 overflow-hidden">
                <img
                  src={startBannerImg}
                  alt="Cante com Confiança START — Base do desenvolvimento vocal"
                  className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#E31837]">
                    <Mic2 className="w-3.5 h-3.5" />
                    <span>Base Vocal · Fundamentos</span>
                  </span>
                  <span className="text-xs font-semibold tracking-wider text-slate-500 tabular-nums">
                    01
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-white font-display mb-3">
                  Cante com Confiança START
                </h3>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  A base sólida para quem deseja começar ou fortalecer seu desenvolvimento vocal,
                  construindo postura, respiração e afinação com segurança desde os primeiros passos.
                </p>
              </div>
            </div>

            <div className="px-6 sm:px-8 pb-6 sm:pb-8 pt-4 border-t border-white/5 flex items-center justify-between text-xs text-slate-400">
              <span>Ponto de partida e consolidação da voz</span>
              <a
                href={kiwifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackInitiateCheckout()}
                className="text-slate-200 hover:text-[#E31837] font-semibold inline-flex items-center gap-1 transition-colors whitespace-nowrap"
              >
                <span>Acessar no Club</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </article>

          {/* 2. Cante com Confiança PRO */}
          <article className="group rounded-3xl border border-[#E31837]/30 bg-slate-900/85 hover:border-[#E31837]/60 overflow-hidden flex flex-col justify-between transition-all glow-card">
            <div>
              <div className="relative aspect-video bg-[#080C16] border-b border-white/5 overflow-hidden">
                <img
                  src="/assets/aistudio/image_cad8224e.png"
                  alt="Cante com Confiança PRO — Aprofundamento e evolução vocal"
                  className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#E31837]">
                    <Award className="w-3.5 h-3.5" />
                    <span>Aprofundamento · Evolução</span>
                  </span>
                  <span className="text-xs font-semibold tracking-wider text-slate-500 tabular-nums">
                    02
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-white font-display mb-3">
                  Cante com Confiança PRO
                </h3>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  Uma trilha de aprofundamento e evolução para quem deseja desenvolver ainda mais
                  suas habilidades vocais, refinando técnica, interpretação e domínio expressivo.
                </p>
              </div>
            </div>

            <div className="px-6 sm:px-8 pb-6 sm:pb-8 pt-4 border-t border-white/5 flex items-center justify-between text-xs text-slate-400">
              <span>Caminho de evolução contínua</span>
              <a
                href={kiwifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackInitiateCheckout()}
                className="text-[#E31837] hover:text-white font-semibold inline-flex items-center gap-1 transition-colors whitespace-nowrap"
              >
                <span>Acessar no Club</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </article>
        </div>

        {/* Row 2: Communication, Construindo Violonistas (Preview) & New Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
          {/* 3. Conteúdos de Comunicação */}
          <article className="group rounded-2xl border border-white/10 bg-slate-900/60 hover:bg-slate-900/90 hover:border-[#E31837]/40 p-6 sm:p-7 flex flex-col justify-between transition-all glow-card">
            <div>
              <div className="flex items-center justify-between gap-4 mb-5">
                <div className="w-10 h-10 rounded-xl bg-slate-800/90 border border-white/10 flex items-center justify-center text-[#E31837] group-hover:scale-105 transition-transform">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <span className="text-xs font-semibold tracking-wider text-slate-500 tabular-nums">
                  03
                </span>
              </div>

              <div className="text-xs font-semibold uppercase tracking-wider text-[#E31837] mb-2">
                Expressão &amp; Presença
              </div>

              <h3 className="text-xl font-bold text-white font-display mb-3">
                Conteúdos de Comunicação
              </h3>

              <p className="text-sm text-slate-300 leading-relaxed">
                Conteúdos voltados à comunicação e ao desenvolvimento da expressão, fortalecendo sua
                clareza, presença e naturalidade ao cantar e se expressar diante de outras pessoas.
              </p>
            </div>

            <div className="pt-4 mt-6 border-t border-white/5 text-xs text-slate-400">
              Comunicação autêntica aplicada à voz
            </div>
          </article>

          {/* 4. Construindo Violonistas — Parceria com Tiago Carmo (PRÉVIA) */}
          <article className="group rounded-2xl border border-[#E31837]/30 bg-slate-900/75 hover:bg-slate-900/95 hover:border-[#E31837]/50 p-6 sm:p-7 flex flex-col justify-between transition-all glow-card">
            <div>
              <div className="flex items-center justify-between gap-4 mb-5">
                <div className="w-10 h-10 rounded-xl bg-[#E31837]/15 border border-[#E31837]/30 flex items-center justify-center text-[#E31837] group-hover:scale-105 transition-transform">
                  <Music className="w-5 h-5" />
                </div>
                <span className="text-xs font-semibold tracking-wider text-slate-500 tabular-nums">
                  04
                </span>
              </div>

              <div className="text-xs font-semibold uppercase tracking-wider text-[#E31837] mb-2">
                Parceria Tiago Carmo · Prévia no Club
              </div>

              <h3 className="text-xl font-bold text-white font-display mb-3">
                Construindo Violonistas (Prévia)
              </h3>

              <p className="text-sm text-slate-300 leading-relaxed">
                Em parceria com <strong className="text-white font-semibold">Tiago Carmo</strong>,
                o Club disponibiliza uma prévia especial do curso Construindo Violonistas para quem
                deseja ter contato com o universo do violão.
              </p>
            </div>

            <div className="pt-4 mt-6 border-t border-white/10 flex items-start gap-2 text-xs text-slate-300 leading-relaxed">
              <Info className="w-4 h-4 text-[#E31837] shrink-0 mt-0.5" />
              <span>
                Disponível como <strong className="text-white">prévia</strong> dentro do Club — não
                inclui o curso completo.
              </span>
            </div>
          </article>

          {/* 5. Novos Conteúdos e Materiais */}
          <article className="group rounded-2xl border border-white/10 bg-slate-900/60 hover:bg-slate-900/90 hover:border-[#E31837]/40 p-6 sm:p-7 flex flex-col justify-between transition-all glow-card">
            <div>
              <div className="flex items-center justify-between gap-4 mb-5">
                <div className="w-10 h-10 rounded-xl bg-slate-800/90 border border-white/10 flex items-center justify-center text-[#E31837] group-hover:scale-105 transition-transform">
                  <FolderPlus className="w-5 h-5" />
                </div>
                <span className="text-xs font-semibold tracking-wider text-slate-500 tabular-nums">
                  05
                </span>
              </div>

              <div className="text-xs font-semibold uppercase tracking-wider text-[#E31837] mb-2">
                Ambiente Vivo · Em Expansão
              </div>

              <h3 className="text-xl font-bold text-white font-display mb-3">
                Novos Conteúdos e Materiais
              </h3>

              <p className="text-sm text-slate-300 leading-relaxed">
                O Club é um ambiente vivo, pensado para receber novos conteúdos e materiais de apoio
                ao longo do tempo, oferecendo novas possibilidades para você continuar evoluindo.
              </p>
            </div>

            <div className="pt-4 mt-6 border-t border-white/5 text-xs text-slate-400">
              Novos materiais adicionados ao longo do tempo
            </div>
          </article>
        </div>

        {/* Bottom Action Strip */}
        <div className="mt-10 sm:mt-12 rounded-2xl border border-white/10 bg-slate-900/70 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-white font-display mb-1">
              Pronto para acessar tudo o que existe dentro do Club?
            </h3>
            <p className="text-xs sm:text-sm text-slate-400">
              Garanta sua assinatura pela Kiwify com acesso imediato ao ambiente do Cante com
              Confiança Club.
            </p>
          </div>

          <a
            href={kiwifyUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackInitiateCheckout()}
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm font-bold text-white bg-[#E31837] hover:bg-[#c4122d] shadow-lg shadow-[#E31837]/30 transition-all transform hover:-translate-y-0.5 whitespace-nowrap shrink-0"
          >
            <span>Inscreva-se Aqui</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};
