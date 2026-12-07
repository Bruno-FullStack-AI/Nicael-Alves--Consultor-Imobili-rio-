import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, ShieldCheck, X } from 'lucide-react';
import { SITE_CONFIG, WHATSAPP_MESSAGES, buildWhatsAppUrl } from '../../data/siteConfig';
import { MagneticShimmerButton } from '../ui/MagneticShimmerButton';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';

const NAV_LINKS = [
  { label: 'Apartamentos', href: '#apartamentos' },
  { label: 'Como Funciona', href: '#como-funciona' },
  { label: 'Sobre Mim', href: '#sobre' },
];

export const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const whatsappHref = buildWhatsAppUrl(WHATSAPP_MESSAGES.headerCta);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 backdrop-blur-md border-b ${
        scrolled
          ? 'bg-black/75 border-white/10 py-3 shadow-[0_12px_40px_rgba(0,0,0,0.55)]'
          : 'bg-black/60 border-white/[0.08] py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Elegant Typographic Brand + CRECI Badge */}
        <a
          href="#topo"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="Voltar ao topo — Nicael Alves Consultoria Imobiliária"
        >
          {/* Minimalist Architectural Monogram */}
          <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#1A1B20] to-[#0A0A0B] border border-[#D4AF37]/35 shadow-[0_0_20px_rgba(212,175,55,0.12)] group-hover:border-[#D4AF37]/70 transition-colors">
            <span className="font-display text-lg font-extrabold tracking-tight text-gold-gradient">
              N
            </span>
            <span className="absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full bg-[#D4AF37]" />
          </div>

          <div className="flex flex-col">
            <div className="flex items-center gap-2 sm:gap-2.5 flex-wrap">
              <span className="font-display text-base sm:text-lg font-bold tracking-[0.16em] text-white">
                {SITE_CONFIG.broker.brandTitle}
              </span>
              <span className="hidden sm:inline-block h-3.5 w-px bg-white/20" />
              <span className="hidden sm:inline-block text-xs font-medium tracking-wide text-[#A1A1AA]">
                {SITE_CONFIG.broker.brandSubtitle}
              </span>

              {/* Discreet Editable CRECI Badge */}
              <span className="inline-flex items-center gap-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 px-2 py-0.5 text-[10px] sm:text-[11px] font-medium tracking-wide text-[#F3DFA2]">
                <ShieldCheck className="w-3 h-3 text-[#D4AF37]" />
                {SITE_CONFIG.broker.creciLabel}
              </span>
            </div>
            <span className="sm:hidden text-[11px] text-[#A1A1AA] leading-tight mt-0.5">
              {SITE_CONFIG.broker.brandSubtitle}
            </span>
          </div>
        </a>

        {/* Quick Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8" aria-label="Navegação principal">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative text-sm font-medium text-[#A1A1AA] hover:text-white transition-colors py-1 group"
            >
              {link.label}
              <span className="absolute inset-x-0 -bottom-0.5 h-px scale-x-0 group-hover:scale-x-100 transition-transform origin-left bg-gradient-to-r from-[#D4AF37] to-transparent" />
            </a>
          ))}
        </nav>

        {/* Desktop CTA + Mobile Hamburger */}
        <div className="flex items-center gap-2.5">
          <div className="hidden sm:block">
            <MagneticShimmerButton
              href={whatsappHref}
              variant="whatsapp"
              size="sm"
              ariaLabel="Falar com Nicael Alves no WhatsApp"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Falar no WhatsApp</span>
            </MagneticShimmerButton>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/[0.05] border border-white/10 text-white hover:border-[#D4AF37]/40 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Glass Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="lg:hidden overflow-hidden border-t border-white/10 bg-[#0A0A0B]/95 backdrop-blur-xl"
          >
            <div className="px-4 py-5 space-y-4">
              <div className="flex flex-col space-y-1">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-3 py-3 rounded-xl text-base font-medium text-white/90 hover:text-white hover:bg-white/[0.05] transition-colors flex items-center justify-between"
                  >
                    <span>{link.label}</span>
                    <span className="text-xs text-[#D4AF37]">→</span>
                  </a>
                ))}
              </div>

              <div className="pt-2 border-t border-white/10 flex flex-col gap-3">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl bg-[#25D366] text-[#05180C] font-semibold text-sm shadow-[0_0_24px_rgba(37,211,102,0.35)]"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Falar no WhatsApp Agora</span>
                </a>
                <p className="text-center text-[11px] text-[#A1A1AA]">
                  Atendimento direto com {SITE_CONFIG.broker.name} • {SITE_CONFIG.broker.creciLabel}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
