# 💼 Portfólio

Aplicação web de portfólio pessoal desenvolvida para apresentar trajetória profissional, formação acadêmica, certificações, habilidades técnicas e projetos desenvolvidos, com suporte a múltiplos idiomas, alternância de tema e páginas dedicadas de detalhes.

---

### ✨ Funcionalidades

- **Seções Interativas:** Apresenta as seções de início, sobre (habilidades, educação e certificações), projetos e experiência profissional com navegação por âncoras e indicador lateral de seção.
- **Vitrine e Detalhes de Projetos:** Exibe um projeto em destaque e um carrossel de projetos com rotas dedicadas (`/projects/$id`) contendo descrição completa, tecnologias, links externos e galeria com visualização ampliada (Lightbox).
- **Histórico de Experiências:** Lista as experiências profissionais com páginas de detalhes (`/experiences/$id`) organizadas por empresa, período, projetos realizados e tecnologias utilizadas.
- **Internacionalização (PT/EN):** Permite alternar todo o conteúdo da aplicação entre Português e Inglês.
- **Tema Claro e Escuro:** Alternância entre modo claro e escuro com persistência e plano de fundo animado.

---

### 🛠️ Tecnologias

- **Front-end & Roteamento:** React 19, TypeScript, TanStack Start, TanStack Router
- **Estilização & UI:** Tailwind CSS v4, Embla Carousel, Lucide React, Hugeicons
- **Build & Servidor:** Vite 8, Nitro
- **Qualidade de Código:** ESLint, Prettier
- **Deploy:** Vercel (`vercel.json` configurado para `tanstack-start`)

---

### 🚀 Como Rodar Localmente

**Pré-requisitos**

- Node.js (versão compatível com Vite 8 / `@types/node` ^22)
- npm

**Passos**

1. Clone o repositório:

```bash
git clone git@github.com:joao72neto/portfolio.git
cd portfolio
```

2. Instale as dependências:

```bash
npm install
```

3. Inicie o servidor de desenvolvimento (porta `3000`):

```bash
npm run dev
```

A aplicação ficará disponível em `http://localhost:3000`.

Outros scripts úteis para desenvolvimento:

```bash
# Executar o linter
npm run lint

# Verificar formatação com Prettier
npm run check

# Formatar código e aplicar correções do ESLint
npm run format
```

---

### 📦 Build / Release

Para gerar o build de produção (client e SSR via Vite + Nitro):

```bash
npm run build
```

Os arquivos gerados ficam no diretório `.output/` (com ativos públicos em `.output/public/` e manifesto em `.output/nitro.json`).

Para visualizar o build de produção localmente:

```bash
npm run preview
```

O projeto também conta com o arquivo `vercel.json` configurado para deploy automático na Vercel utilizando o framework `tanstack-start`.
