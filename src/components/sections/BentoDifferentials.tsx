import React from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Compass,
  Landmark,
  ShieldCheck,
  SlidersHorizontal,
  Video,
} from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';
import { SpotlightCard } from '../ui/SpotlightCard';
import { StaggeredBlurText } from '../ui/StaggeredBlurText';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';

export const BentoDifferentials: React.FC = () => {
  return (
    <section
      id="como-funciona"
      className="relative py-20 sm:py-28 bg-[#0D0E11] border-t border-white/[0.06] overflow-hidden scroll-mt-20"
    >
      {/* Subtle Fine Architectural Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-arch-grid-fine opacity-60 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_50%,#000_40%,transparent_100%)]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37] mb-3">
            <span className="h-px w-6 bg-[#D4AF37]" />
            <span>Como Funciona • Diferenciais</span>
          </div>

          <StaggeredBlurText
            as="h2"
            text="Por que comprar seu apartamento com acompanhamento especializado?"
            highlightWords={['acompanhamento', 'especializado?']}
            className="font-display text-3xl sm:text-4xl lg:text-[2.7rem] font-bold tracking-tight text-white leading-[1.15]"
          />

          <p className="text-sm sm:text-base text-[#A1A1AA] mt-4 max-w-2xl leading-relaxed">
            Atendimento em quatro pilares para ajudar você a encontrar opções adequadas
            e tomar decisões com mais clareza.
          </p>
        </div>

        {/* Asymmetric Modern Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6">
          {/* BENTO 1 (7 Cols): Curadoria Inteligente */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.55 }}
            className="md:col-span-7"
          >
            <SpotlightCard className="h-full p-6 sm:p-8 justify-between">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="relative flex h-13 w-13 p-3.5 items-center justify-center rounded-2xl bg-gradient-to-br from-[#D4AF37]/20 to-[#F59E0B]/5 border border-[#D4AF37]/40 text-[#F3DFA2] shadow-[0_0_30px_rgba(212,175,55,0.2)]">
                    <SlidersHorizontal className="w-6 h-6" />
                  </div>
                  <span className="font-display text-xs font-bold tracking-[0.2em] text-white/25">
                    01 / CURADORIA
                  </span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight mb-3">
                  Curadoria Inteligente
                </h3>

                <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed max-w-xl">
                  Você não perde tempo visitando imóveis fora do seu perfil; eu filtro as
                  melhores opções pra você com base na rotina da sua família, insolação,
                  padrão de acabamento e potencial real de valorização.
                </p>
              </div>

              {/* Interactive Architectural Filter Visual */}
              <div className="mt-7 pt-5 border-t border-white/[0.07] flex flex-wrap items-center gap-2">
                {[
                  '✓ Posição Nascente / Ventilado',
                  '✓ Localização Estratégica',
                  '✓ Planta Inteligente',
                  '✓ Alta Liquidez',
                ].map((chip) => (
                  <span
                    key={chip}
                    className="inline-flex items-center px-3 py-1.5 rounded-lg bg-[#0A0A0B]/90 border border-[#D4AF37]/25 text-xs font-medium text-[#F3DFA2]/90"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>

          {/* BENTO 2 (5 Cols): Simulação e Crédito Bancário */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="md:col-span-5"
          >
            <SpotlightCard className="h-full p-6 sm:p-8 justify-between">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="relative flex p-3.5 items-center justify-center rounded-2xl bg-gradient-to-br from-[#D4AF37]/20 to-[#F59E0B]/5 border border-[#D4AF37]/40 text-[#F3DFA2] shadow-[0_0_30px_rgba(212,175,55,0.2)]">
                    <Landmark className="w-6 h-6" />
                  </div>
                  <span className="font-display text-xs font-bold tracking-[0.2em] text-white/25">
                    02 / CRÉDITO
                  </span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight mb-3">
                  Simulação e Crédito Bancário
                </h3>

                <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                  Converse sobre as possibilidades de financiamento e uso do FGTS. As condições
                  e a aprovação dependem da análise da instituição financeira.
                </p>
              </div>

              {/* Bank Approval Micro-Panel */}
              <div className="mt-7 rounded-xl bg-[#0A0A0B]/85 border border-white/[0.07] p-3.5">
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="text-[#A1A1AA]">Comparativo Multi-Bancos</span>
                  <span className="text-[#25D366] font-semibold">Compare o CET</span>
                </div>
                <div className="grid grid-cols-4 gap-1.5 text-[11px] font-medium text-center">
                  {['Caixa', 'Itaú', 'Bradesco', 'Santander'].map((bank) => (
                    <div
                      key={bank}
                      className="py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.06] text-white/80"
                    >
                      {bank}
                    </div>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* BENTO 3 (5 Cols): Segurança na negociação */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.55, delay: 0.14 }}
            className="md:col-span-5"
          >
            <SpotlightCard className="h-full p-6 sm:p-8 justify-between">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="relative flex p-3.5 items-center justify-center rounded-2xl bg-gradient-to-br from-[#D4AF37]/20 to-[#F59E0B]/5 border border-[#D4AF37]/40 text-[#F3DFA2] shadow-[0_0_30px_rgba(212,175,55,0.2)]">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D4AF37]/12 border border-[#D4AF37]/35 px-2.5 py-1 text-[11px] font-semibold text-[#F3DFA2]">
                    {SITE_CONFIG.broker.creciLabel}
                  </span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight mb-3">
                  Segurança na negociação
                </h3>

                <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                  Atenção aos detalhes da negociação e à documentação do imóvel, para que
                  você possa tomar decisões com mais tranquilidade.
                </p>
              </div>

              <div className="mt-7 pt-4 border-t border-white/[0.07] space-y-2 text-xs text-white/85">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span>Atenção à documentação do imóvel e vendedor</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span>Acompanhamento na assinatura e registro em cartório</span>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* BENTO 4 (7 Cols): Atendimento Direto no WhatsApp */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="md:col-span-7"
          >
            <SpotlightCard
              spotlightColor="rgba(37, 211, 102, 0.11)"
              borderGlowColor="rgba(37, 211, 102, 0.55)"
              className="h-full p-6 sm:p-8 justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="relative flex p-3.5 items-center justify-center rounded-2xl bg-[#25D366]/15 border border-[#25D366]/40 text-[#5BF092] shadow-[0_0_30px_rgba(37,211,102,0.2)]">
                    <WhatsAppIcon className="w-6 h-6" />
                  </div>
                  <span className="font-display text-xs font-bold tracking-[0.2em] text-white/25">
                    04 / AGILIDADE VIP
                  </span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight mb-3">
                  Atendimento Direto no WhatsApp
                </h3>

                <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed max-w-xl">
                  Converse diretamente pelo WhatsApp para conhecer opções e solicitar
                  informações sobre imóveis e visitas.
                </p>
              </div>

              {/* Interactive Video/WhatsApp Experience Preview */}
              <div className="mt-7 rounded-xl bg-[#0A0A0B]/85 border border-white/[0.07] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#25D366]/15 text-[#5BF092] border border-[#25D366]/30">
                    <Video className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs sm:text-sm font-semibold text-white">
                      Informações sobre imóveis
                    </p>
                    <p className="text-xs text-[#A1A1AA]">
                      Consulte a disponibilidade de fotos, vídeos e plantas
                    </p>
                  </div>
                </div>

                <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D4AF37]">
                  <Compass className="w-4 h-4" />
                  <span>Visitas sob medida</span>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
