import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { buildWhatsAppUrl } from '../../data/siteConfig';
import { SpotlightCard } from '../ui/SpotlightCard';
import { StaggeredBlurText } from '../ui/StaggeredBlurText';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';

// As imagens são ilustrativas: substitua por imóveis reais após confirmar disponibilidade.
const REGIOES = [
  { nome: 'Fortaleza', image: '/images/apartamento-1.jpg' },
  { nome: 'Eusébio', image: '/images/apartamento-2.jpg' },
  { nome: 'Maracanaú', image: '/images/apartamento-3.jpg' },
];

export const ApartmentsShowcase: React.FC = () => (
  <section id="apartamentos" className="relative py-20 sm:py-28 bg-[#0A0A0B] overflow-hidden scroll-mt-20">
    <div className="pointer-events-none absolute top-24 right-0 w-[500px] h-[500px] rounded-full bg-[#D4AF37]/[0.06] blur-[140px]" aria-hidden="true" />
    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mb-10 sm:mb-14">
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37] mb-3"><span className="h-px w-6 bg-[#D4AF37]" />Sua próxima conquista</div>
        <StaggeredBlurText as="h2" text="Encontre oportunidades na região ideal" highlightWords={['oportunidades', 'ideal']} className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-white leading-tight" />
        <p className="text-sm sm:text-base text-[#A1A1AA] mt-4 leading-relaxed">Apartamentos de médio e alto padrão para morar ou investir. Escolha a região e consulte as opções disponíveis diretamente com Nicael.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {REGIOES.map((regiao, i) => (
          <motion.div key={regiao.nome} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }}>
            <SpotlightCard className="h-full">
              <div className="relative h-56 overflow-hidden">
                <img src={regiao.image} loading="lazy" alt="Imagem arquitetônica ilustrativa" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121316] via-transparent to-black/20" />
                <span className="absolute top-4 left-4 rounded-full bg-black/70 backdrop-blur-sm border border-white/20 px-3 py-1 text-[11px] text-white">Imagem ilustrativa</span>
              </div>
              <div className="p-6 pt-3 flex flex-col flex-1">
                <p className="text-xs text-[#D4AF37] uppercase tracking-wider flex items-center gap-1.5"><MapPin className="w-4 h-4" /> Ceará</p>
                <h3 className="mt-2 font-display font-bold text-2xl text-white">{regiao.nome}</h3>
                <p className="text-sm text-[#A1A1AA] mt-3 leading-relaxed flex-1">Consulte apartamentos e condições disponíveis para o seu perfil nesta região.</p>
                <a href={buildWhatsAppUrl(`Olá, Nicael! Gostaria de conhecer apartamentos de médio e alto padrão em ${regiao.nome}. Pode me enviar as opções disponíveis?`)} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex justify-center items-center gap-2 rounded-xl border border-[#25D366]/40 bg-[#25D366]/10 hover:bg-[#25D366] text-[#5BF092] hover:text-[#05180C] px-4 py-3.5 text-sm font-semibold transition-colors"><WhatsAppIcon className="w-4 h-4" /> Consultar opções <ArrowUpRight className="w-4 h-4" /></a>
              </div>
            </SpotlightCard>
          </motion.div>
        ))}
      </div>
      <p className="mt-5 text-xs text-[#A1A1AA]">Imagens ilustrativas. Imóveis, valores e disponibilidade sob consulta.</p>
    </div>
  </section>
);
