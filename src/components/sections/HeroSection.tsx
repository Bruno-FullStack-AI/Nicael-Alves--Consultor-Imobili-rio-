import React, { useRef } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';
import {
  ArrowDownRight,
  BadgeCheck,
  Building2,
  CheckCircle2,
  Clock,
  FileCheck2,
  Sparkles,
} from 'lucide-react';
import { SITE_CONFIG, WHATSAPP_MESSAGES, buildWhatsAppUrl } from '../../data/siteConfig';
import { MagneticShimmerButton } from '../ui/MagneticShimmerButton';
import { StaggeredBlurText } from '../ui/StaggeredBlurText';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';

export const HeroSection: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);

  // Interactive Radial Golden Spotlight following pointer in Hero
  const pointerX = useMotionValue(50);
  const pointerY = useMotionValue(35);

  const smoothX = useSpring(pointerX, { stiffness: 90, damping: 25 });
  const smoothY = useSpring(pointerY, { stiffness: 90, damping: 25 });

  const dynamicHeroSpotlight = useMotionTemplate`radial-gradient(680px circle at ${smoothX}% ${smoothY}%, rgba(212, 175, 55, 0.14), rgba(245, 158, 11, 0.04) 45%, transparent 75%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    pointerX.set(((e.clientX - rect.left) / rect.width) * 100);
    pointerY.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  const primaryWhatsAppUrl = buildWhatsAppUrl(WHATSAPP_MESSAGES.heroPrimary);
  const cardWhatsAppUrl = buildWhatsAppUrl(WHATSAPP_MESSAGES.heroVisualCard);

  return (
    <section
      id="topo"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-[92vh] pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28 flex items-center overflow-hidden bg-[#0A0A0B]"
    >
      {/* 1. Architectural Animated Grid + Radial Golden Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-arch-grid opacity-90 [mask-image:radial-gradient(ellipse_85%_75%_at_50%_40%,#000_55%,transparent_100%)]"
      />

      {/* Ambient Center Golden Architectural Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[480px] rounded-full bg-gradient-to-b from-[#D4AF37]/15 via-[#F59E0B]/8 to-transparent blur-[120px]"
      />

      {/* Interactive Cursor-Tracking Radial Spotlight */}
      <motion.div
        aria-hidden="true"
        style={{ background: dynamicHeroSpotlight }}
        className="pointer-events-none absolute inset-0"
      />

      {/* Subtle Architectural Elevation Lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden xl:block absolute inset-y-0 left-10 w-px bg-gradient-to-b from-transparent via-white/[0.06] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden xl:block absolute inset-y-0 right-10 w-px bg-gradient-to-b from-transparent via-white/[0.06] to-transparent"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: High-Converting Copy & CTAs */}
          <div className="lg:col-span-7 text-left">
            {/* Animated Top Authority Badge */}
            <motion.div
              initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2 rounded-full bg-white/[0.04] border border-[#D4AF37]/35 px-3.5 py-1.5 mb-6 shadow-[0_0_25px_rgba(212,175,55,0.12)] backdrop-blur-md"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
              <span className="text-xs sm:text-sm font-medium tracking-wide text-[#F3DFA2]">
                ✨ Apartamentos de médio e alto padrão • Atendimento Personalizado
              </span>
            </motion.div>

            {/* Staggered Blur-In Headline (H1) */}
            <StaggeredBlurText
              as="h1"
              text="Apartamentos de médio e alto padrão em Fortaleza, Eusébio e Maracanaú."
              highlightWords={['Fortaleza,', 'Eusébio', 'Maracanaú.']}
              className="font-display text-3xl sm:text-5xl lg:text-[3.35rem] font-bold tracking-tight leading-[1.12] text-white mb-6"
            />

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="text-base sm:text-lg lg:text-xl text-[#A1A1AA] leading-relaxed max-w-2xl mb-9"
            >
              Encontre o imóvel ideal para morar ou investir com orientação personalizada
              de Nicael Alves, corretor de imóveis há mais de 5 anos.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4"
            >
              <MagneticShimmerButton
                href={primaryWhatsAppUrl}
                variant="whatsapp"
                size="lg"
                className="w-full sm:w-auto justify-center"
              >
                <WhatsAppIcon className="w-5 h-5 shrink-0" />
                <span>Receber Opções no WhatsApp</span>
              </MagneticShimmerButton>

              <MagneticShimmerButton
                href="#apartamentos"
                external={false}
                variant="glass"
                size="lg"
                className="w-full sm:w-auto justify-center"
              >
                <span>Ver Apartamentos em Destaque</span>
                <ArrowDownRight className="w-4 h-4 text-[#D4AF37]" />
              </MagneticShimmerButton>
            </motion.div>

            {/* Micro-Trust Bar below CTAs */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="mt-8 pt-6 border-t border-white/[0.07] flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs sm:text-sm text-[#A1A1AA]"
            >
              <div className="flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#25D366]" />
                </span>
                <span>Atendimento personalizado</span>
              </div>
              <div className="flex items-center gap-1.5">
                <BadgeCheck className="w-4 h-4 text-[#D4AF37]" />
                <span>{SITE_CONFIG.broker.creciLabel}</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Prova Visual — Stylized Floating Consultation & CRECI Security Card */}
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative"
          >
            {/* Outer Ambient Glow */}
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-[#D4AF37]/20 via-transparent to-[#25D366]/15 blur-2xl opacity-75"
            />

            {/* Main Architectural Visual Proof Container */}
            <div className="relative rounded-3xl bg-[#121316]/90 border border-white/10 backdrop-blur-xl p-4 sm:p-5 shadow-[0_24px_80px_rgba(0,0,0,0.75)] overflow-hidden">
              {/* Top Specular Gold Line */}
              <div className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/70 to-transparent" />

              {/* Featured Architectural Preview Image */}
              <div className="relative h-52 sm:h-60 rounded-2xl overflow-hidden mb-4 border border-white/10">
                <img
                  src="/images/apartamento-1.jpg"
                  alt="Imagem ilustrativa de apartamento de alto padrão"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B] via-[#0A0A0B]/30 to-transparent" />

                <span className="absolute bottom-12 right-3 text-[10px] text-white bg-black/70 px-2 py-1 rounded">Imagem ilustrativa</span>
                {/* Registro profissional */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-black/70 backdrop-blur-md border border-[#D4AF37]/45 px-3 py-1 text-[11px] font-semibold text-[#F3DFA2]">
                    <FileCheck2 className="w-3.5 h-3.5 text-[#D4AF37]" />
                    {SITE_CONFIG.broker.creciLabel}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#25D366]/20 backdrop-blur-md border border-[#25D366]/40 px-2.5 py-1 text-[11px] font-medium text-[#7AF5A5]">
                    <Clock className="w-3 h-3" />
                    Rápido
                  </span>
                </div>

                {/* Bottom Overlay Caption */}
                <div className="absolute bottom-3 left-3.5 right-3.5 flex items-end justify-between">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.14em] text-[#D4AF37] font-semibold">
                      Curadoria Personalizada
                    </p>
                    <p className="font-display text-sm sm:text-base font-bold text-white">
                      Prontos para Morar & Lançamentos
                    </p>
                  </div>
                  <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-white/10 backdrop-blur-md border border-white/15">
                    <Building2 className="w-4 h-4 text-[#F3DFA2]" />
                  </div>
                </div>
              </div>

              {/* Stylized Live WhatsApp Consultation Preview */}
              <div className="rounded-2xl bg-[#0A0A0B]/90 border border-white/[0.08] p-4 space-y-3.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="relative">
                      <img
                        src={SITE_CONFIG.broker.photo}
                        alt={SITE_CONFIG.broker.name}
                        className="w-10 h-10 rounded-full object-cover object-top border border-[#D4AF37]/50"
                      />
                      <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-[#25D366] ring-2 ring-[#0A0A0B]" />
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-sm font-semibold text-white">
                          {SITE_CONFIG.broker.name} • Consultor
                        </span>
                        <BadgeCheck className="w-4 h-4 text-[#D4AF37]" />
                      </div>
                      <p className="text-[11px] text-[#25D366] font-medium">
                        WhatsApp Business • Aberto 24 horas
                      </p>
                    </div>
                  </div>
                  <span className="text-[10px] uppercase tracking-wider px-2 py-1 rounded-md bg-white/[0.04] text-[#A1A1AA] border border-white/[0.06]">
                    VIP
                  </span>
                </div>

                {/* Simulated Message Bubble */}
                <div className="rounded-xl rounded-tl-sm bg-[#16181D] border border-white/[0.06] p-3 text-xs sm:text-[13px] text-white/90 leading-relaxed">
                  “Conte comigo para encontrar <span className="text-[#F3DFA2] font-semibold">opções de apartamentos</span> dentro do seu perfil e entender as possibilidades de financiamento.”
                </div>

                {/* Checklist Pills + Mini Action */}
                <div className="flex items-center justify-between gap-2 pt-1">
                  <div className="flex items-center gap-3 text-[11px] text-[#A1A1AA]">
                    <span className="inline-flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#25D366]" />
                      Análise Documental
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37]" />
                      Orientação de crédito
                    </span>
                  </div>

                  <a
                    href={cardWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#25D366] hover:text-[#5BF092] transition-colors shrink-0"
                  >
                    <span>Iniciar</span>
                    <span>→</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
