# Nicael Alves — Consultoria Imobiliária

Landing page em React, TypeScript, Vite, Tailwind CSS e Framer Motion.

## Executar

```bash
npm install
npm run dev
```

Para gerar a versão de produção, execute `npm run build`.

## Antes de publicar

Os dados da página são exemplos e precisam ser revisados. Edite `src/data/siteConfig.ts` para configurar:

- `creciLabel`: registro informado: CRECI-CE 21718 (confirme antes de publicar);
- `whatsappNumber`: número informado: 558581820753 (confirme se está completo e recebe mensagens pelo WhatsApp);
- `instagramHandle` e `instagramUrl`: identificação e link oficiais do Instagram (@nicaelalves.corretor);
- `yearsExperience`: anos de experiência (atualmente 5, exibido como +5 anos);
- região, bairros, fotografia e demais dados do corretor;
- `src/components/sections/ApartmentsShowcase.tsx`: regiões e imagens ilustrativas. Substitua por imóveis reais somente após confirmar autorização e disponibilidade.

As imagens arquitetônicas em `public/images/` são geradas por IA e **ilustrativas**, não representam imóveis disponíveis. A foto de perfil de Nicael foi recortada da captura de tela fornecida; por sua resolução limitada, substitua-a pela foto original autorizada em alta resolução. Revise também os textos e as promessas de atendimento de todas as seções conforme os serviços efetivamente prestados; confira o CRECI e o telefone e não publique a página com imóveis, preços ou informações não verificados.

Os links de WhatsApp são gerados por `buildWhatsAppUrl` em `src/data/siteConfig.ts`; as mensagens de cada seção podem ser editadas no mesmo arquivo; as mensagens das regiões estão em `ApartmentsShowcase.tsx`. O formulário monta uma mensagem com nome, objetivo e faixa de valor; os dados são encaminhados ao WhatsApp e não são armazenados pela página.
