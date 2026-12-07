/**
 * ============================================================================
 * CONFIGURAÇÃO CENTRALIZADA — NICAEL ALVES CONSULTORIA IMOBILIÁRIA
 * Edite aqui o número do WhatsApp, CRECI, anos de experiência, foto e imóveis.
 * ============================================================================
 */
export const SITE_CONFIG = {
  broker: {
    name: 'Nicael Alves',
    brandTitle: 'NICAEL ALVES',
    brandSubtitle: 'Consultoria Imobiliária',
    creciLabel: 'CRECI-CE 21718', // Confira o registro antes de publicar
    creciNumberOnly: '21718',
    whatsappNumber: '558581820753', // Formato DDI + DDD + Número (apenas dígitos)
    whatsappDisplay: '(85) 8182-0753',
    instagramHandle: '@nicaelalves.corretor',
    instagramUrl: 'https://www.instagram.com/nicaelalves.corretor/',
    region: 'Fortaleza, Eusébio e Maracanaú • CE',
    focusNeighborhoods: ['Fortaleza', 'Eusébio', 'Maracanaú'],
    yearsExperience: 5 as number | null, // Mais de 5 anos de experiência
    photo: '/images/nicael-perfil.jpg', // Foto recortada da captura do perfil do Instagram; substitua pela original em alta resolução
  },
  developerCredit: {
    text: 'Desenvolvido por Bruno Santos Soluções Digitais',
  },
};

/**
 * Gera links estruturados do WhatsApp com mensagem personalizada codificada.
 */
export function buildWhatsAppUrl(message: string): string {
  const encodedMessage = encodeURIComponent(message.trim());
  return `https://wa.me/${SITE_CONFIG.broker.whatsappNumber}?text=${encodedMessage}`;
}

export const WHATSAPP_MESSAGES = {
  headerCta:
    'Olá, Nicael! Vim pelo seu site e gostaria de falar sobre opções de apartamentos.',
  heroPrimary:
    'Olá, Nicael! Vim pela sua página e quero receber opções personalizadas de apartamentos para o meu perfil.',
  heroVisualCard:
    'Olá, Nicael! Quero fazer uma consultoria rápida no WhatsApp com simulação de financiamento e curadoria de apartamentos.',
  aboutSection:
    'Olá, Nicael! Vi sua trajetória no site e gostaria de conversar diretamente com você para encontrar meu apartamento ideal.',
  floatingDock:
    'Olá, Nicael! Estou no seu site agora e gostaria de tirar uma dúvida rápida sobre apartamentos.',
  footerCta:
    'Olá, Nicael! Vim pelo rodapé do seu site e gostaria de atendimento personalizado.',
};
