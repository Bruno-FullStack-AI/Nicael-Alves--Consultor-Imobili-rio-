import React from 'react';
import { motion } from 'framer-motion';
import { SITE_CONFIG, WHATSAPP_MESSAGES, buildWhatsAppUrl } from '../../data/siteConfig';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';

export const FloatingWhatsAppDock: React.FC = () => {
  const dockHref = buildWhatsAppUrl(WHATSAPP_MESSAGES.floatingDock);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-50 flex items-center gap-3"
    >
      {/* Glass Tooltip Label on Desktop */}
      <a
        href={dockHref}
        target="_blank"
        rel="noopener noreferrer"
        className="hidden md:flex items-center gap-2.5 rounded-full bg-black/75 backdrop-blur-md border border-white/12 px-4 py-2 text-xs font-medium text-white shadow-[0_8px_30px_rgba(0,0,0,0.5)] hover:border-[#25D366]/50 transition-colors"
      >
        <span className="h-2 w-2 rounded-full bg-[#25D366]" />
        <span>Falar com {SITE_CONFIG.broker.name} agora</span>
      </a>

      {/* Floating WhatsApp Orb with Soft Pulse */}
      <a
        href={dockHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Conversar com ${SITE_CONFIG.broker.name} pelo WhatsApp`}
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-[#05180C] shadow-[0_8px_32px_rgba(37,211,102,0.5)] hover:scale-105 active:scale-95 transition-transform"
      >
        {/* Soft Pulse Ring */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full bg-[#25D366] animate-pulse-soft"
        />

        {/* Online Indicator Dot */}
        <span
          aria-hidden="true"
          className="absolute top-0 right-0 h-3.5 w-3.5 rounded-full bg-[#80FFAE] ring-2 ring-[#0A0A0B]"
        />

        <WhatsAppIcon className="relative z-10 w-7 h-7" />
      </a>
    </motion.div>
  );
};
