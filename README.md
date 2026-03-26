# 🩺 Lacrei Saúde — Plataforma de Cuidado Inclusivo

Aplicação web desenvolvida com **Next.js 16 + TypeScript + Styled-Components**, focada em acessibilidade, responsividade, performance e fidelidade à identidade visual da Lacrei Saúde (Marsha Design System).

---

## 📋 Sobre o Projeto

A Lacrei Saúde é uma plataforma que conecta a comunidade LGBTQIA+ a profissionais de saúde capacitados. Este projeto implementa duas páginas interativas:

- **Página Inicial (/)** — Hero, serviços com cards expansíveis, estatísticas, profissionais em destaque, depoimentos e CTA.
- **Quem Somos (/quem-somos)** — Missão e valores, timeline da empresa, profissionais, FAQ com accordion e formulário de contato.

### Funcionalidades

- ✅ Header e Footer personalizados com identidade Lacrei Saúde
- ✅ Três botões interativos com ações reais (navegação e interação)
- ✅ Responsividade mobile-first
- ✅ Acessibilidade (HTML semântico, ARIA, skip links, contraste, foco visível)
- ✅ Performance (lazy loading, otimização de fontes, SSG)
- ✅ Mock de integração com API simulada (JSON local)
- ✅ Testes unitários com Jest + React Testing Library

---

## 🚀 Como Rodar Localmente

### Pré-requisitos

- Node.js 18+ (recomendado: 20+)
- npm 9+

### Instalação

```bash
git clone <url-do-repositório>
cd lacrei-saude
npm install
```

### Desenvolvimento

```bash
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

### Testes

```bash
# Rodar todos os testes
npm test

# Rodar em modo watch
npm run test:watch

# Rodar com cobertura
npm run test:coverage
```

### Lint

```bash
npm run lint
```

---

## 🏗️ Build e Deploy

### Build de Produção

```bash
npm run build
```

### Iniciar em Produção

```bash
npm run build
npm start
```

### Deploy na Vercel

1. Faça push do projeto para um repositório no GitHub.
2. Acesse [vercel.com](https://vercel.com) e importe o repositório.
3. A Vercel detecta automaticamente o Next.js e configura o build.
4. Cada push na branch `main` gera um deploy automático.

---

## 🔄 Proposta de Rollback

### Rollback via Vercel

A Vercel mantém o histórico completo de deploys. Para restaurar uma versão anterior:

1. Acesse o dashboard do projeto na Vercel.
2. Vá em **Deployments** e localize o deploy anterior desejado.
3. Clique nos três pontos (⋯) ao lado do deploy e selecione **"Promote to Production"**.
4. O deploy anterior será promovido instantaneamente, sem necessidade de rebuild.

### Rollback via Git

```bash
# Identificar o commit desejado
git log --oneline

# Reverter para o commit anterior mantendo histórico
git revert HEAD

# Ou criar uma branch a partir de um commit específico
git checkout -b rollback/<versão> <commit-hash>
git push origin rollback/<versão>
```

### Preview Deploys

Cada Pull Request gera um **Preview Deploy** com URL única na Vercel, permitindo validar mudanças antes de chegar à produção.

---

## 🧪 Registro de Testes

### Componentes testados (19 testes em 3 suítes):

| Componente | Testes | Cobertura |
|------------|--------|-----------|
| **Button** | 6 testes | Renderização, click handler, link mode, disabled state, aria-label |
| **Header** | 7 testes | Logo, navegação, skip link, hamburger menu, toggle, aria-current, landmark |
| **ServiceCard** | 6 testes | Renderização, expand/collapse, aria-label dinâmico, ícone |

### Ferramentas utilizadas:
- **Jest 30** — Test runner
- **React Testing Library** — Testes focados no comportamento do usuário
- **jest-dom** — Matchers extras para DOM assertions

---

## 🎨 Escolhas Visuais e Técnicas

### Design System

- **Cores**: Paleta baseada no Marsha Design System — verde primário (#018762), roxo secundário (#5B2E91), com variações de contraste validadas.
- **Tipografia**: [Nunito](https://fonts.google.com/specimen/Nunito) — fontes carregadas via `next/font` para performance otimizada.
- **Espaçamento e Border Radius**: Sistema de tokens consistente com escala harmônica.
- **Sombras**: Hierarquia visual com 4 níveis de elevação.

### Acessibilidade

- **HTML semântico**: `<header>`, `<main>`, `<footer>`, `<nav>`, `<section>`, `<article>`, `<blockquote>`
- **Skip link**: "Pular para o conteúdo principal" para navegação por teclado
- **ARIA**: `aria-label`, `aria-expanded`, `aria-controls`, `aria-current`, `aria-live`, `role`
- **Foco visível**: Outline de 3px em todos os elementos interativos via `:focus-visible`
- **Redução de movimento**: `prefers-reduced-motion` respeitado globalmente
- **Contraste**: Cores validadas para ratio mínimo AA (4.5:1 texto, 3:1 elementos UI)

### Performance

- **Static Site Generation (SSG)**: Páginas pré-renderizadas em build time
- **next/font**: Fontes otimizadas sem layout shift (FOUT)
- **Styled-Components SSR**: Registry com `useServerInsertedHTML` para zero FOUC
- **Bundle otimizado**: Tree-shaking automático do Next.js + Turbopack

### Arquitetura

- **Next.js App Router**: Roteamento baseado em sistema de arquivos
- **Componentes modulares**: Cada componente em pasta própria com barrel export
- **Separação client/server**: Client components explícitos com `'use client'`
- **Mock API**: Dados simulados com funções async, prontos para substituição por API real

---

## 📁 Estrutura do Projeto

```
src/
├── app/
│   ├── layout.tsx            # Layout raiz (Header + Footer)
│   ├── page.tsx              # Página inicial (SSG wrapper)
│   ├── HomeClient.tsx        # Conteúdo interativo da home
│   ├── globals.css           # Reset mínimo
│   └── quem-somos/
│       ├── page.tsx          # Página Quem Somos (SSG + metadata)
│       └── QuemSomosClient.tsx
├── components/
│   ├── Accordion/            # FAQ accordion acessível
│   ├── Button/               # Botão reutilizável (link/button)
│   ├── ContactForm/          # Formulário de contato
│   ├── Footer/               # Footer institucional
│   ├── Header/               # Header com nav responsiva
│   ├── ProfessionalList/     # Cards de profissionais
│   ├── ServiceCard/          # Card de serviço expansível
│   └── Testimonials/         # Depoimentos
├── lib/
│   ├── registry.tsx          # Styled-Components SSR registry
│   └── ThemeWrapper.tsx      # Provider do tema
├── mocks/
│   └── data.ts               # Mock de dados e funções fetch simuladas
├── styles/
│   ├── GlobalStyles.ts       # Estilos globais
│   ├── styled.d.ts           # Tipagem do tema
│   └── theme.ts              # Design tokens
└── test-utils.tsx            # Utilitário de teste com ThemeProvider
```

---

## 🛠️ Tecnologias

| Tecnologia | Versão | Uso |
|------------|--------|-----|
| Next.js | 16.2 | Framework React com SSR/SSG |
| TypeScript | 5.x | Tipagem estática |
| Styled-Components | 6.x | CSS-in-JS com tematização |
| Jest | 30.x | Test runner |
| React Testing Library | 16.x | Testes de componentes |
| MSW | 2.x | Mock de API (disponível) |

---

## 📄 Licença

Projeto desenvolvido como desafio técnico para a Lacrei Saúde.
