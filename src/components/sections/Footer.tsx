import React from 'react';
import { Instagram, MapPin, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG, WHATSAPP_MESSAGES, buildWhatsAppUrl } from '../../data/siteConfig';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const whatsappFooterUrl = buildWhatsAppUrl(WHATSAPP_MESSAGES.footerCta);

  return (
    <footer className="relative bg-[#070708] border-t border-white/[0.08] pt-14 pb-24 sm:pb-12">
      {/* Subtle Top Champagne Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-1/4 top-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/40 to-transparent"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/[0.07]">
          {/* Brand + Prominent Mandatory CRECI Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#121316] border border-[#D4AF37]/40">
                <span className="font-display text-lg font-extrabold text-gold-gradient">
                  N
                </span>
              </div>
              <div>
                <p className="font-display text-lg font-bold tracking-[0.16em] text-white">
                  {SITE_CONFIG.broker.brandTitle}
                </p>
                <p className="text-xs text-[#A1A1AA]">
                  {SITE_CONFIG.broker.brandSubtitle}
                </p>
              </div>
            </div>

            <p className="text-sm text-[#A1A1AA] max-w-sm leading-relaxed">
              Especialista na venda de apartamentos prontos para morar, na planta e alto
              padrão com acompanhamento na escolha e orientação sobre financiamento.
            </p>

            {/* Highlighted CRECI Legal Box (Mandatory for Real Estate Advertising) */}
            <div className="inline-flex items-center gap-2.5 rounded-xl bg-[#121316] border border-[#D4AF37]/40 px-4 py-2.5 shadow-[0_0_24px_rgba(212,175,55,0.1)]">
              <ShieldCheck className="w-5 h-5 text-[#D4AF37] shrink-0" />
              <div>
                <p className="text-[10px] uppercase tracking-wider text-[#A1A1AA]">
                  Registro Profissional Obrigatório
                </p>
                <p className="font-display text-sm font-bold text-[#F3DFA2]">
                  {SITE_CONFIG.broker.name} • {SITE_CONFIG.broker.creciLabel}
                </p>
              </div>
            </div>
          </div>

          {/* Region & Quick Navigation */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Região de Atuação & Navegação
            </h3>

            <div className="flex items-start gap-2 text-sm text-[#A1A1AA]">
              <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
              <span>{SITE_CONFIG.broker.region}</span>
            </div>

            <ul className="space-y-2.5 text-sm text-[#A1A1AA] pt-1">
              <li>
                <a href="#apartamentos" className="hover:text-[#F3DFA2] transition-colors">
                  Vitrine de Apartamentos
                </a>
              </li>
              <li>
                <a href="#como-funciona" className="hover:text-[#F3DFA2] transition-colors">
                  Diferenciais do Atendimento
                </a>
              </li>
              <li>
                <a href="#sobre" className="hover:text-[#F3DFA2] transition-colors">
                  Sobre o Corretor {SITE_CONFIG.broker.name}
                </a>
              </li>
              <li>
                <a href="#simulacao" className="hover:text-[#F3DFA2] transition-colors">
                  Solicitar seleção personalizada
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Channels: Instagram & WhatsApp */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Canais Diretos
            </h3>

            <div className="flex flex-col gap-3">
              <a
                href={whatsappFooterUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-4 py-3 rounded-xl bg-[#25D366] hover:bg-[#20c45c] text-[#05180C] font-semibold text-sm transition-all shadow-[0_0_24px_rgba(37,211,102,0.28)]"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Chamar no WhatsApp</span>
              </a>

              {SITE_CONFIG.broker.instagramUrl && <a
                href={SITE_CONFIG.broker.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-4 py-3 rounded-xl bg-[#121316] hover:bg-white/[0.06] text-white border border-white/10 hover:border-[#D4AF37]/40 font-medium text-sm transition-all"
              >
                <Instagram className="w-4 h-4 text-[#D4AF37]" />
                <span>{SITE_CONFIG.broker.instagramHandle || 'Instagram'}</span>
              </a>}
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Developer Credit */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#71717A]">
          <p className="text-center sm:text-left">
            © {currentYear} {SITE_CONFIG.broker.name} Consultoria Imobiliária (
            {SITE_CONFIG.broker.creciLabel}). Todos os direitos reservados.
          </p>

          <p className="text-center sm:text-right text-[#8E8E98] font-medium">
            {SITE_CONFIG.developerCredit.text}
          </p>
        </div>
      </div>
    </footer>
  );
};
