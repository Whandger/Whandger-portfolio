# Whandger Wolffenbüttel — Portfolio

Portfólio pessoal e vitrine de projetos de **Whandger Wolffenbüttel**, desenvolvido em **Vite + React 19 + TypeScript** com design autoral em obsidiana e dourado, animações fluidas, modo bilíngue (PT/EN), destaque interativo para o mod **Rune Legacy** (CurseForge & GitHub) e canal direto para contratação de projetos sob medida — incluindo **fluxos de agentes de IA**, aplicações Full Stack, sistemas 3D/Java e landing pages.

🔗 **GitHub Pages:** https://whandger.github.io/Whandger-portfolio/

## Stack

- **Vite 8** + **React 19** + **TypeScript**
- **Design System em CSS Modular** (`src/styles/tokens.css`, `global.css`, `sections.css`)
- **Tipografia editorial**: *Cormorant Garamond*, *Plus Jakarta Sans* e *JetBrains Mono*
- **Animações e micro-interações**: Canvas sutil de partículas douradas (`GoldDustCanvas`), barras de progresso, `SpotlightSurface`, `Reveal`, `AnimatedCounter` e `Lightbox` em tela cheia
- **Assets otimizados em WebP** (estáticos e animações do Rune Legacy) com carregamento rápido em mobile e desktop

## Scripts

```bash
npm install
npm run dev      # Servidor de desenvolvimento local
npm run lint     # Verificação estática com Oxlint
npm run build    # Checagem TypeScript + build de produção em dist/
npm run preview  # Pré-visualização local do build de produção
```

## Deploy

O deploy automatizado para o **GitHub Pages** está configurado via GitHub Actions em [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).
