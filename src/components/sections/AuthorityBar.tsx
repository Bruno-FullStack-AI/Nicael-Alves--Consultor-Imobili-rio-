import React from 'react';
import { motion } from 'framer-motion';
import { Award, Landmark, MessageSquareHeart } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';
import { NumberTicker } from '../ui/NumberTicker';

export const AuthorityBar: React.FC = () => {
  return (
    <section
      aria-label="Métricas de autoridade e confiança"
      className="relative z-20 border-y border-white/[0.08] bg-[#121316]/90 backdrop-blur-md"
    >
      {/* Subtle Top & Bottom Gold Glow Accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-1/4 top-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/45 to-transparent"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10">
          {/* Metric 1: +X Anos */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.55 }}
            className="pb-7 md:pb-0 md:pr-8 lg:pr-12 flex items-start sm:items-center gap-4"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] shadow-[0_0_24px_rgba(212,175,55,0.12)]">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <div className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                {SITE_CONFIG.broker.yearsExperience !== null ? (
                  <NumberTicker value={SITE_CONFIG.broker.yearsExperience} prefix="+" suffix=" Anos" className="text-gold-gradient" />
                ) : <span className="text-gold-gradient">+X Anos</span>}
              </div>
              <p className="text-sm text-[#A1A1AA] mt-1 leading-snug">
                realizando sonhos no mercado imobiliário
              </p>
            </div>
          </motion.div>

          {/* Metric 2: +100% Suporte Financiamento */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="py-7 md:py-0 md:px-8 lg:px-12 flex items-start sm:items-center gap-4"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] shadow-[0_0_24px_rgba(212,175,55,0.12)]">
              <Landmark className="w-6 h-6" />
            </div>
            <div>
              <div className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                <span className="text-gold-gradient">Orientação</span>
              </div>
              <p className="text-sm text-[#A1A1AA] mt-1 leading-snug">
                em financiamento, sujeito à análise bancária
              </p>
            </div>
          </motion.div>

          {/* Metric 3: Atendimento VIP */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="pt-7 md:pt-0 md:pl-8 lg:pl-12 flex items-start sm:items-center gap-4"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#25D366]/10 border border-[#25D366]/30 text-[#25D366] shadow-[0_0_24px_rgba(37,211,102,0.12)]">
              <MessageSquareHeart className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <span className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                  Atendimento VIP
                </span>
                <span className="inline-flex items-center rounded-full bg-[#25D366]/15 border border-[#25D366]/35 px-2 py-0.5 text-[11px] font-semibold text-[#6EF29E]">
                  <NumberTicker value={100} suffix="% Direto" duration={1.8} />
                </span>
              </div>
              <p className="text-sm text-[#A1A1AA] mt-1 leading-snug">
                WhatsApp Business aberto 24 horas
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
