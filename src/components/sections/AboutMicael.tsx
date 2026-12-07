import React from 'react';
import { motion } from 'framer-motion';
import { BadgeCheck, Building, KeyRound, MapPin, Shield } from 'lucide-react';
import { SITE_CONFIG, WHATSAPP_MESSAGES, buildWhatsAppUrl } from '../../data/siteConfig';
import { MagneticShimmerButton } from '../ui/MagneticShimmerButton';
import { Perspective3DCard } from '../ui/Perspective3DCard';
import { StaggeredBlurText } from '../ui/StaggeredBlurText';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';

export const AboutMicael: React.FC = () => {
  const directWhatsAppUrl = buildWhatsAppUrl(WHATSAPP_MESSAGES.aboutSection);

  return (
    <section
      id="sobre"
      className="relative py-20 sm:py-28 bg-[#0A0A0B] border-t border-white/[0.06] overflow-hidden scroll-mt-20"
    >
      {/* Subtle Golden Ambient Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-0 -translate-y-1/2 w-[480px] h-[480px] rounded-full bg-[#D4AF37]/[0.07] blur-[140px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: 3D Perspective Portrait Card + Verified CRECI Seal */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <Perspective3DCard className="max-w-md mx-auto lg:max-w-none">
              <div className="relative rounded-3xl p-2.5 bg-gradient-to-b from-[#D4AF37]/35 via-white/10 to-white/[0.04] shadow-[0_30px_80px_rgba(0,0,0,0.75)]">
                <div className="relative rounded-[1.35rem] overflow-hidden bg-[#121316]">
                  {/* Foto extraída da captura do perfil público, sem reconstrução por IA */}
                  <div className="aspect-[4/5] w-full flex flex-col items-center justify-center bg-arch-grid relative px-6 pb-20 pt-16">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(212,175,55,0.16),transparent_60%)]" />
                    <div className="relative rounded-full p-1.5 border border-[#D4AF37]/60 bg-[#D4AF37]/10 shadow-[0_0_55px_rgba(212,175,55,0.16)]">
                      <img src={SITE_CONFIG.broker.photo} alt={`Foto de perfil de ${SITE_CONFIG.broker.name}`} loading="lazy" className="w-44 h-44 sm:w-52 sm:h-52 rounded-full object-cover" />
                    </div>
                    <p className="relative mt-5 text-xs uppercase tracking-[0.2em] text-[#D4AF37]">Consultoria imobiliária</p>
                  </div>

                  {/* Top-Right Verified CRECI Seal */}
                  <div className="absolute top-4 right-4 z-10">
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-black/75 backdrop-blur-md border border-[#D4AF37]/55 px-3.5 py-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.5)]">
                      <BadgeCheck className="w-4 h-4 text-[#D4AF37]" />
                      <span className="text-xs font-semibold tracking-wide text-[#F3DFA2]">
                        Registro profissional
                      </span>
                    </div>
                  </div>

                  {/* Floating Bottom Identity Card */}
                  <div className="absolute bottom-4 left-4 right-4 z-10">
                    <div className="rounded-2xl bg-[#0A0A0B]/85 backdrop-blur-xl border border-white/15 p-4 shadow-[0_16px_40px_rgba(0,0,0,0.65)]">
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <p className="font-display text-base sm:text-lg font-bold text-white leading-tight">
                            {SITE_CONFIG.broker.name} — Corretor de Imóveis
                          </p>
                          <p className="text-xs sm:text-sm font-semibold text-[#D4AF37] mt-1">
                            {SITE_CONFIG.broker.creciLabel}
                          </p>
                        </div>
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-[#D4AF37]">
                          <Shield className="w-5 h-5" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Perspective3DCard>
          </motion.div>

          {/* Right Column: Human, Warm & High-Authority Presentation */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37] mb-3">
              <span className="h-px w-6 bg-[#D4AF37]" />
              <span>Autoridade Pessoal</span>
            </div>

            <StaggeredBlurText
              as="h2"
              text="Mais do que vender imóveis: meu compromisso é encontrar o apartamento certo para a sua nova fase."
              highlightWords={['compromisso', 'apartamento', 'certo']}
              className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white leading-[1.18] mb-6"
            />

            <div className="space-y-4 text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
              <p>
                Prazer, sou o <strong className="text-white font-semibold">{SITE_CONFIG.broker.name}</strong>,
                consultor imobiliário especialista em imóveis de médio e alto padrão. Há mais
                de 5 anos realizando sonhos em Fortaleza, Eusébio e Maracanaú, ajudo clientes a
                encontrar apartamentos prontos para morar e lançamentos na planta. Ao longo da minha
                trajetória, percebi que comprar um apartamento é uma das decisões mais
                importantes da vida — e que ninguém merece passar por isso com insegurança ou
                perdendo finais de semana em visitas que não fazem sentido.
              </p>

              <p>
                Por isso, meu atendimento é{' '}
                <strong className="text-white font-semibold">
                  100% consultivo, humano e transparente
                </strong>
                . Busco entender seus objetivos para apresentar opções alinhadas à sua rotina,
                localização desejada e orçamento.
              </p>

              <p>
                Da primeira conversa no WhatsApp às próximas etapas da compra, você pode
                contar com orientação e acompanhamento. A aprovação do financiamento depende
                da análise da instituição financeira.
              </p>
            </div>

            {/* Operating Neighborhoods & Highlights */}
            <div className="mt-7 p-4 sm:p-5 rounded-2xl bg-[#121316] border border-white/[0.08] space-y-3.5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#F3DFA2]">
                <MapPin className="w-4 h-4 text-[#D4AF37]" />
                <span>Regiões de atuação ({SITE_CONFIG.broker.region})</span>
              </div>

              <div className="flex flex-wrap gap-2">
                {SITE_CONFIG.broker.focusNeighborhoods.map((hood) => (
                  <span
                    key={hood}
                    className="px-3 py-1 rounded-lg bg-[#0A0A0B] border border-white/10 text-xs font-medium text-white/85"
                  >
                    {hood}
                  </span>
                ))}
                <span className="px-3 py-1 rounded-lg bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-xs font-medium text-[#F3DFA2]">
                  + Condomínios Selecionados
                </span>
              </div>

              <div className="pt-3 border-t border-white/[0.07] grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#A1A1AA]">
                <div className="flex items-center gap-2">
                  <Building className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span>Atenção aos detalhes de cada empreendimento</span>
                </div>
                <div className="flex items-center gap-2">
                  <KeyRound className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span>Suporte completo até a entrega das chaves</span>
                </div>
              </div>
            </div>

            {/* Direct CTA */}
            <div className="mt-8">
              <MagneticShimmerButton
                href={directWhatsAppUrl}
                variant="whatsapp"
                size="lg"
                className="w-full sm:w-auto justify-center"
              >
                <WhatsAppIcon className="w-5 h-5" />
                <span>Conversar diretamente com Nicael</span>
              </MagneticShimmerButton>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
