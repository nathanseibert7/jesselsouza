import React, { useState } from 'react';
import { Volume2, Sparkles, Instagram, ArrowRight } from 'lucide-react';
import { vocalAudio, VOCAL_PITCHES } from '../utils/audio';
import { EXISTING_KIWIFY_CHECKOUT_URL } from '../config/pricing';
import { trackInitiateCheckout } from '../utils/pixel';

interface ShowcaseSectionProps {
  onContactClick: () => void;
}

export const ShowcaseSection: React.FC<ShowcaseSectionProps> = ({ onContactClick }) => {
  const [playingNote, setPlayingNote] = useState<string | null>(null);
  const [selectedVideo, setSelectedVideo] = useState<number>(0);
  const [isPlayingAudioDemo, setIsPlayingAudioDemo] = useState(false);
  const kiwifyUrl = EXISTING_KIWIFY_CHECKOUT_URL;

  const handlePlayNote = (noteObj: typeof VOCAL_PITCHES[0]) => {
    setPlayingNote(noteObj.note);
    vocalAudio.playTone(noteObj.freq, 2.0);
    setTimeout(() => {
      setPlayingNote(null);
    }, 2000);
  };

  const handlePlayArpeggio = () => {
    setIsPlayingAudioDemo(true);
    vocalAudio.playArpeggio([261.63, 329.63, 392.0, 523.25]);
    setTimeout(() => {
      setIsPlayingAudioDemo(false);
    }, 1800);
  };

  const showcases = [
    {
      id: 0,
      title: 'Cante com Confiança ao Vivo',
      subtitle: 'Performance vocal ao vivo com Jessel Souza',
      category: 'Palco & Voz',
      description: 'Veja como controle dinâmico, afinação e consciência vocal sustentam a voz ao vivo — unindo preparação técnica e vivência de palco como vocalista da Banda Nave Som.',
      image: '/assets/aistudio/image_badd6c1d.png',
      aspect: 'Ao Vivo',
    },
    {
      id: 1,
      title: 'Cante com Confiança PRO',
      subtitle: 'Técnica, Interpretação, Performance e Resultado',
      category: 'Nível Avançado',
      description: 'O módulo PRO leva você a um novo patamar de expressividade, presença e saúde vocal para palcos, estúdio ou gravações autorais.',
      image: '/assets/aistudio/image_cad8224e.png',
      aspect: 'Formação PRO',
    },
    {
      id: 2,
      title: 'Vocal ao Vivo com a Banda',
      subtitle: 'Resistência vocal e microfonação de palco',
      category: 'Prática de Estrada',
      description: 'Aprenda a cantar com clareza em sistemas de som de alta potência sem forçar as cordas vocais.',
      image: '/assets/aistudio/image_2a10d812.png',
      aspect: 'Ao Vivo',
    },
  ];

  const currentShowcase = showcases[selectedVideo];

  return (
    <section id="apresentacoes" className="py-24 sm:py-32 bg-[#0F172A] relative border-t border-white/5">
      {/* Background ambient lighting */}
      <div
        className="absolute top-1/3 right-10 w-96 h-96 bg-[#E31837]/10 rounded-full blur-[140px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-[#E31837] mb-2">
              <span>Palco &amp; Prática Vocal</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white font-display leading-tight">
              Apresentações &amp; Afinação
            </h2>
          </div>
          <div className="max-w-md">
            <p className="text-sm sm:text-base text-slate-400 mb-2">
              Veja como Jessel Souza aplica sua formação musical e consciência vocal na prática de palco.
            </p>
            <a
              href="https://www.instagram.com/jesselsouza/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-[#E31837] hover:underline font-semibold flex items-center gap-1.5"
            >
              <Instagram className="w-3.5 h-3.5" />
              <span>Acompanhe os bastidores no Instagram @jesselsouza</span>
            </a>
          </div>
        </div>

        {/* Video / Performance Showcase Display */}
        <div className="rounded-3xl border border-white/10 bg-slate-900/90 overflow-hidden shadow-2xl mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            
            {/* Visual Screen (8 cols) - REAL USER ASSET */}
            <div className="lg:col-span-8 relative min-h-[360px] sm:min-h-[460px] bg-black">
              <img
                src={currentShowcase.image}
                alt={currentShowcase.title}
                className="w-full h-full object-cover opacity-95"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-transparent to-black/30" />

              {/* Floating Badge */}
              <div className="absolute top-6 left-6 flex items-center gap-2">
                <span className="bg-[#E31837] text-white text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-md shadow-md">
                  {currentShowcase.category}
                </span>
                <span className="bg-black/60 backdrop-blur-md text-slate-300 text-[11px] font-medium px-3 py-1 rounded-md border border-white/10">
                  {currentShowcase.aspect}
                </span>
              </div>

              {/* Bottom Info Bar */}
              <div className="absolute bottom-6 left-6 right-6">
                <h3 className="text-xl sm:text-2xl font-bold text-white font-display mb-1">
                  {currentShowcase.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300">
                  {currentShowcase.subtitle}
                </p>
              </div>
            </div>

            {/* Showcase Selector Playlist (4 cols) */}
            <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-white/10 bg-slate-900/60">
              <div>
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-4">
                  Sessões de Performance
                </span>
                <div className="space-y-3">
                  {showcases.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedVideo(idx)}
                      className={`w-full text-left p-4 rounded-xl transition-all border ${
                        selectedVideo === idx
                          ? 'bg-[#E31837]/15 border-[#E31837]/50 text-white'
                          : 'bg-white/[0.03] border-white/5 text-slate-400 hover:text-white hover:bg-white/[0.06]'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[11px] font-bold text-[#E31837] uppercase tracking-wider">
                          0{idx + 1}. {item.aspect}
                        </span>
                        {selectedVideo === idx && (
                          <span className="w-2 h-2 rounded-full bg-[#E31837]" />
                        )}
                      </div>
                      <div className="text-sm font-semibold font-display text-white">
                        {item.title}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-white/10 mt-6 space-y-3">
                <p className="text-xs text-slate-400 leading-relaxed">
                  {currentShowcase.description}
                </p>
                <a
                  href={kiwifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackInitiateCheckout()}
                  className="w-full py-3 px-4 text-xs font-bold text-white bg-[#E31837] hover:bg-[#c4122d] rounded-lg shadow-md transition-colors text-center flex items-center justify-center gap-2"
                >
                  <span>Matricule-se no Curso Oficial</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>

            </div>

          </div>
        </div>

        {/* Interactive Vocal Ear Training / Tuner Box */}
        <div className="rounded-2xl border border-white/10 bg-gradient-to-r from-slate-900/90 to-slate-900/50 p-6 sm:p-8 relative overflow-hidden">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            
            <div className="max-w-md">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#E31837] mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Ferramenta Interativa de Afinação</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white font-display mb-2">
                Teste sua afinação vocal agora
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Clique nas notas para ouvir as frequências fundamentais usadas no aquecimento vocal de Jessel Souza antes de subir no palco.
              </p>
            </div>

            {/* Note buttons */}
            <div className="w-full lg:w-auto flex flex-col sm:flex-row items-center gap-3">
              <div className="flex flex-wrap items-center gap-2">
                {VOCAL_PITCHES.map((pitch) => (
                  <button
                    key={pitch.note}
                    type="button"
                    onClick={() => handlePlayNote(pitch)}
                    className={`px-3.5 py-2.5 rounded-xl text-xs font-semibold border transition-all ${
                      playingNote === pitch.note
                        ? 'bg-[#E31837] text-white border-[#E31837] shadow-lg shadow-[#E31837]/30 scale-105'
                        : 'bg-slate-800/80 text-slate-200 border-white/10 hover:border-[#E31837]/40 hover:text-white hover:bg-slate-800'
                    }`}
                    title={pitch.name}
                  >
                    <span>{pitch.note}</span>
                  </button>
                ))}
              </div>

              {/* Arpeggio Warm-up trigger */}
              <button
                type="button"
                onClick={handlePlayArpeggio}
                disabled={isPlayingAudioDemo}
                className="w-full sm:w-auto px-4 py-2.5 rounded-xl text-xs font-semibold bg-white/10 hover:bg-white/15 text-white border border-white/15 transition-all flex items-center justify-center gap-2"
              >
                <Volume2 className="w-3.5 h-3.5 text-[#E31837]" />
                <span>{isPlayingAudioDemo ? 'Ouvindo tríade...' : 'Tríade vocal'}</span>
              </button>
            </div>

          </div>

          {/* Feedback bar if playing */}
          {playingNote && (
            <div className="mt-4 pt-4 border-t border-white/10 flex items-center gap-3 text-xs text-[#E31837]">
              <div className="flex items-center gap-1">
                <span className="w-1 h-3 bg-[#E31837] animate-pulse" />
                <span className="w-1 h-5 bg-[#E31837] animate-pulse delay-75" />
                <span className="w-1 h-4 bg-[#E31837] animate-pulse delay-150" />
                <span className="w-1 h-2 bg-[#E31837] animate-pulse" />
              </div>
              <span className="text-slate-300 font-medium">
                Emitindo nota de referência: <strong className="text-white">{playingNote}</strong>. Cante em uníssono!
              </span>
            </div>
          )}

        </div>

      </div>
    </section>
  );
};
