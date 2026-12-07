import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Home, Lock, Sparkles, TrendingUp, User, Wallet } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../../data/siteConfig';
import { MagneticShimmerButton } from '../ui/MagneticShimmerButton';
import { StaggeredBlurText } from '../ui/StaggeredBlurText';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';

type GoalOption = 'Morar' | 'Investir';

const BUDGET_RANGES = [
  'Até R$ 450 mil',
  'R$ 450 mil a R$ 750 mil',
  'R$ 750 mil a R$ 1,2 milhão',
  'Acima de R$ 1,2 milhão',
];

export const QuickSimulationCTA: React.FC = () => {
  const [clientName, setClientName] = useState('');
  const [goal, setGoal] = useState<GoalOption>('Morar');
  const [budgetRange, setBudgetRange] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const trimmedName = clientName.trim();
    const greeting = trimmedName
      ? `Olá, ${SITE_CONFIG.broker.name}! Me chamo *${trimmedName}*.`
      : `Olá, ${SITE_CONFIG.broker.name}! Vim pelo seu site.`;

    const customMessage = `${greeting} Procuro opções de apartamentos para *${goal}*${budgetRange ? ` na faixa de *${budgetRange}*` : ''}. Pode me enviar uma seleção personalizada?`;

    const targetUrl = buildWhatsAppUrl(customMessage);
    window.open(targetUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="simulacao"
      className="relative py-20 sm:py-28 bg-[#0A0A0B] overflow-hidden scroll-mt-20"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Large Dark-Gradient Box with Animated Gold Border Beam */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="border-beam-gold relative rounded-[2rem] bg-gradient-to-b from-[#16171D] via-[#111216] to-[#0B0C0E] p-6 sm:p-10 lg:p-14 border border-[#D4AF37]/25 shadow-[0_30px_100px_rgba(0,0,0,0.85)] overflow-hidden"
        >
          {/* Internal Golden Radial Ambient Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[620px] h-[320px] rounded-full bg-gradient-to-b from-[#D4AF37]/22 via-[#F59E0B]/10 to-transparent blur-[90px]"
          />

          <div className="relative z-10">
            {/* Header */}
            <div className="text-center max-w-2xl mx-auto mb-9 sm:mb-11">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#D4AF37]/12 border border-[#D4AF37]/35 px-3.5 py-1.5 text-xs font-semibold text-[#F3DFA2] mb-5">
                <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Consultoria Personalizada</span>
              </div>

              <StaggeredBlurText
                as="h2"
                text="Quer saber quais apartamentos cabem no seu orçamento hoje?"
                highlightWords={['apartamentos', 'orçamento', 'hoje?']}
                className="font-display text-2xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-tight text-white leading-[1.15]"
              />

              <p className="text-sm sm:text-base text-[#A1A1AA] mt-4 leading-relaxed">
                Me chame no WhatsApp ou preencha abaixo para receber uma seleção
                personalizada de acordo com o seu perfil.
              </p>
            </div>

            {/* Interactive Quick Simulation Mini-Form */}
            <form onSubmit={handleSubmit} className="space-y-6 max-w-3xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Field 1: Nome */}
                <div>
                  <label
                    htmlFor="lead-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#F3DFA2] mb-2"
                  >
                    1. Como posso te chamar?
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[#A1A1AA] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="lead-name"
                      type="text"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder="Digite seu nome (opcional)"
                      className="w-full rounded-xl bg-[#0A0A0B]/90 border border-white/12 focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 pl-11 pr-4 py-3.5 text-sm text-white placeholder:text-white/35 outline-none transition-all"
                    />
                  </div>
                </div>

                {/* Field 2: Objetivo (Morar ou Investir) */}
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-[#F3DFA2] mb-2">
                    2. Qual o seu objetivo?
                  </span>
                  <div className="grid grid-cols-2 gap-2.5 p-1 rounded-xl bg-[#0A0A0B]/90 border border-white/12">
                    {(['Morar', 'Investir'] as GoalOption[]).map((option) => {
                      const active = goal === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setGoal(option)}
                          aria-pressed={active}
                          className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-sm font-semibold transition-all ${
                            active
                              ? 'bg-gradient-to-r from-[#D4AF37] to-[#F59E0B] text-[#0A0A0B] shadow-[0_4px_16px_rgba(212,175,55,0.3)]'
                              : 'text-[#A1A1AA] hover:text-white'
                          }`}
                        >
                          {option === 'Morar' ? (
                            <Home className="w-4 h-4" />
                          ) : (
                            <TrendingUp className="w-4 h-4" />
                          )}
                          <span>{option}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Field 3: Faixa de Valor */}
              <div>
                <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#F3DFA2] mb-2.5">
                  <Wallet className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>3. Faixa de valor aproximada (opcional)</span>
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                  {BUDGET_RANGES.map((range) => {
                    const selected = budgetRange === range;
                    return (
                      <button
                        key={range}
                        type="button"
                        onClick={() => setBudgetRange(range)}
                        aria-pressed={selected}
                        className={`px-3.5 py-3 rounded-xl text-xs sm:text-sm font-medium border text-center transition-all ${
                          selected
                            ? 'bg-[#D4AF37]/15 border-[#D4AF37] text-[#FFF3C4] shadow-[0_0_20px_rgba(212,175,55,0.18)]'
                            : 'bg-[#0A0A0B]/80 border-white/10 text-[#A1A1AA] hover:border-white/25 hover:text-white'
                        }`}
                      >
                        {range}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Submit CTA Button */}
              <div className="pt-3 flex flex-col items-center gap-4">
                <MagneticShimmerButton
                  type="submit"
                  variant="whatsapp"
                  size="lg"
                  className="w-full sm:w-auto sm:min-w-[340px] justify-center text-base"
                >
                  <WhatsAppIcon className="w-5 h-5 shrink-0" />
                  <span>Receber Seleção no WhatsApp</span>
                </MagneticShimmerButton>

                <p className="inline-flex items-center gap-1.5 text-xs text-[#A1A1AA]">
                  <Lock className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>
                    As informações serão incluídas na sua mensagem do WhatsApp.
                  </span>
                </p>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
