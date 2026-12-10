import React, { useState } from 'react';
import { Send, Phone, MessageSquare, CheckCircle, ArrowRight } from 'lucide-react';
import {
  ContactFormData,
  validateContactForm,
  buildWhatsAppLink,
} from '../utils/contact';
import { trackContact } from '../utils/pixel';

interface ContactSectionProps {
  selectedInterest?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  selectedInterest = 'Canto & Expressão Vocal',
}) => {
  const teacherPhone = '(51) 99543-1799';

  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    phone: '',
    courseInterest: selectedInterest,
    experienceLevel: 'Iniciante do zero',
    notes: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [generatedWhatsAppUrl, setGeneratedWhatsAppUrl] = useState<string>('');

  // Update interest if prop changed
  React.useEffect(() => {
    if (selectedInterest) {
      setFormData((prev) => ({ ...prev, courseInterest: selectedInterest }));
    }
  }, [selectedInterest]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const validation = validateContactForm(formData);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    const url = buildWhatsAppLink(teacherPhone, formData);
    setGeneratedWhatsAppUrl(url);
    setSubmitted(true);
    trackContact();

    // Open WhatsApp in new tab
    if (typeof window !== 'undefined') {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  const directWhatsAppUrl = buildWhatsAppLink(teacherPhone);

  return (
    <section id="contato" className="py-24 sm:py-32 bg-[#0F172A] relative border-t border-white/5">
      {/* Ambient glow */}
      <div
        className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#E31837]/15 rounded-full blur-[140px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-16 sm:mb-20">
          <div className="text-xs font-semibold tracking-widest uppercase text-[#E31837] mb-3">
            Inicie Sua Jornada
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white font-display leading-tight mb-4">
            Entrar em Contato
          </h2>
          <p className="text-base sm:text-lg text-slate-400 font-normal">
            Agende uma conversa com o professor Jessel Souza e tire suas dúvidas.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Direct Contact Cards (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            
            <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-8 shadow-xl">
              <span className="text-xs font-semibold tracking-wider uppercase text-[#E31837] block mb-2">
                Atendimento Direto
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-white font-display mb-3">
                Fale com Jessel Souza
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed mb-6">
                Tire dúvidas sobre metodologia, disponibilidade de horários e valores das aulas presenciais ou online.
              </p>

              <div className="space-y-4 pt-6 border-t border-white/10">
                <a
                  href={`tel:+5551995431799`}
                  className="flex items-center gap-4 text-slate-200 hover:text-white transition-colors group"
                >
                  <div className="w-10 h-10 rounded-xl bg-slate-800 border border-white/10 flex items-center justify-center text-[#E31837] group-hover:scale-105 transition-transform">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 block">Telefone direto</span>
                    <span className="text-sm font-semibold tracking-wide text-white">
                      (51) 99543-1799
                    </span>
                  </div>
                </a>

                <a
                  href={directWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackContact()}
                  className="flex items-center gap-4 text-slate-200 hover:text-white transition-colors group"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 group-hover:scale-105 transition-transform">
                    <MessageSquare className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 block">WhatsApp oficial</span>
                    <span className="text-sm font-semibold tracking-wide text-emerald-400">
                      Iniciar conversa imediata
                    </span>
                  </div>
                </a>
              </div>
            </div>

            {/* Quick reassurance */}
            <div className="rounded-2xl border border-white/5 bg-slate-900/40 p-6 text-xs text-slate-400 leading-relaxed">
              <span className="text-slate-200 font-semibold block mb-1">
                Sem compromisso inicial:
              </span>
              Conversamos primeiro para entender seu timbre, suas referências musicais e traçar o melhor plano para o seu desenvolvimento vocal.
            </div>

          </div>

          {/* Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-white/10 bg-slate-900/90 p-8 sm:p-10 shadow-2xl relative">
              
              {submitted ? (
                <div className="text-center py-10">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-white font-display mb-3">
                    Mensagem preparada!
                  </h3>
                  <p className="text-sm text-slate-300 max-w-md mx-auto mb-8 leading-relaxed">
                    A janela do WhatsApp foi aberta com seus dados preenchidos. Caso não tenha aberto automaticamente, clique no botão abaixo para iniciar a conversa com Jessel Souza.
                  </p>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <a
                      href={generatedWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackContact()}
                      className="inline-flex items-center justify-center gap-2 px-8 py-3.5 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-500 rounded-xl shadow-lg transition-all"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Abrir conversa no WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="px-6 py-3.5 text-xs text-slate-400 hover:text-white transition-colors"
                    >
                      Editar dados do formulário
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  
                  {/* Nome */}
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                      Seu Nome Completo <span className="text-[#E31837]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Como prefere ser chamado?"
                      className={`w-full px-4 py-3.5 rounded-xl bg-slate-800/80 border text-sm text-white placeholder-slate-500 focus:outline-none transition-colors ${
                        errors.name
                          ? 'border-[#E31837] focus:border-[#E31837]'
                          : 'border-white/10 focus:border-[#E31837]'
                      }`}
                    />
                    {errors.name && (
                      <p className="text-xs text-[#E31837] mt-1.5 font-medium">{errors.name}</p>
                    )}
                  </div>

                  {/* Telefone / WhatsApp */}
                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                      Telefone / WhatsApp com DDD <span className="text-[#E31837]">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="(51) 99999-9999"
                      className={`w-full px-4 py-3.5 rounded-xl bg-slate-800/80 border text-sm text-white placeholder-slate-500 focus:outline-none transition-colors ${
                        errors.phone
                          ? 'border-[#E31837] focus:border-[#E31837]'
                          : 'border-white/10 focus:border-[#E31837]'
                      }`}
                    />
                    {errors.phone && (
                      <p className="text-xs text-[#E31837] mt-1.5 font-medium">{errors.phone}</p>
                    )}
                  </div>

                  {/* Curso / Modalidade */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-course" className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                        Modalidade <span className="text-[#E31837]">*</span>
                      </label>
                      <select
                        id="contact-course"
                        value={formData.courseInterest}
                        onChange={(e) => setFormData({ ...formData, courseInterest: e.target.value })}
                        className="w-full px-4 py-3.5 rounded-xl bg-slate-800 border border-white/10 text-sm text-white focus:outline-none focus:border-[#E31837] transition-colors"
                      >
                        <option value="Canto & Expressão Vocal">Canto &amp; Expressão Vocal</option>
                        <option value="Plano: Plano Mensal (R$ 39,90/mês)">Plano Mensal (R$ 39,90/mês)</option>
                        <option value="Plano: Plano Anual (R$ 390,00/ano)">Plano Anual (R$ 390,00/ano)</option>
                        <option value="Plano: Cante com Confiança START">Plano: Cante com Confiança START</option>
                        <option value="Plano: Cante com Confiança PRO">Plano: Cante com Confiança PRO</option>
                        <option value="Plano: Materiais & Acompanhamento VIP">Plano: Materiais &amp; Acompanhamento VIP</option>
                        <option value="Violão para Cantores">Violão para Cantores</option>
                        <option value="Piano Harmônico">Piano Harmônico</option>
                        <option value="Bateria & Ritmo">Bateria &amp; Ritmo</option>
                        <option value="Plano: Canto & Harmonia">Plano: Canto &amp; Harmonia</option>
                        <option value="Mentoria de Palco & Estúdio">Mentoria de Palco &amp; Estúdio</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="contact-exp" className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                        Nível Atual
                      </label>
                      <select
                        id="contact-exp"
                        value={formData.experienceLevel}
                        onChange={(e) => setFormData({ ...formData, experienceLevel: e.target.value })}
                        className="w-full px-4 py-3.5 rounded-xl bg-slate-800 border border-white/10 text-sm text-white focus:outline-none focus:border-[#E31837] transition-colors"
                      >
                        <option value="Iniciante do zero">Iniciante do zero (nunca cantei)</option>
                        <option value="Intermediário">Intermediário (canto em casa/igreja)</option>
                        <option value="Avançado / Cantor ativo">Avançado / Cantor ativo</option>
                      </select>
                    </div>
                  </div>

                  {/* Notas */}
                  <div>
                    <label htmlFor="contact-notes" className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                      Objetivo ou dúvida (opcional)
                    </label>
                    <textarea
                      id="contact-notes"
                      rows={3}
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      placeholder="Ex: Quero perder o medo de cantar agudos, ou aprender a tocar violão acompanhando minha voz..."
                      className="w-full px-4 py-3 rounded-xl bg-slate-800/80 border border-white/10 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#E31837] transition-colors resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full py-4 px-8 rounded-xl font-semibold text-sm text-white bg-[#E31837] hover:bg-[#c4122d] shadow-xl shadow-[#E31837]/30 hover:shadow-[#E31837]/50 transition-all flex items-center justify-center gap-2 transform hover:-translate-y-0.5 active:translate-y-0"
                  >
                    <span>Enviar mensagem e conversar no WhatsApp</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <p className="text-[11px] text-center text-slate-500">
                    Seus dados são confidenciais e utilizados apenas para o atendimento direto com Jessel Souza.
                  </p>

                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
