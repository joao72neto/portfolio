# Plano de Implementação: Estrutura Base do Portfólio (base-structure)

Este plano descreve em detalhes a implementação da estrutura base do portfólio a partir da especificação aprovada em `docs/specs/base-structure.spec.md`.

---

## 1. Abordagem e Decisões Técnicas

1. **Instalação da Dependência `react-icons`:**
   - Será adicionado o pacote `react-icons` para disponibilizar o ícone `GoHomeFill` da coleção `go` no botão Home do Header, além de preparar o projeto para futuros ícones.
2. **Context API para Tema e Idioma (`src/contexts/`):**
   - **`ThemeContext`:** Gerencia os modos `'light' | 'dark' | 'system'`. O padrão inicial é `'dark'`. Aplica dinamicamente a classe `.dark` no elemento `document.documentElement`, e quando no modo `'system'`, escuta via `matchMedia('(prefers-color-scheme: dark)')`.
   - **`LanguageContext`:** Gerencia os idiomas `'en' | 'pt'`. O padrão inicial é `'en'`. Atualiza o atributo `lang` em `document.documentElement` (`en` ou `pt-BR`) e expõe o estado para as opções de menu e textos.
3. **Componente de Dropdown Reutilizável (`src/components/ui/Dropdown.tsx`):**
   - Um componente de seleção dropdown leve, acessível e estilizado com Tailwind CSS para seleção de Tema e Idioma.
   - Gerencia abertura/fechamento com suporte a clique externo e tecla `Escape`.
4. **Header Sticky com Backdrop-blur (`src/components/layout/Header.tsx`):**
   - Fixação no topo com classes `sticky top-0 z-50 backdrop-blur-md bg-background/80 border-b border-border/40`.
   - **Lado esquerdo:** Botão Home com ícone `GoHomeFill` e scroll suave para o topo via `window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' })`.
   - **Centro (Desktop):** Navegação horizontal com links para `#about`, `#projects` e `#experience`, disparando rolagem suave para os elementos na mesma página.
   - **Direita:** Dropdowns de Tema e Idioma, além do botão de menu hambúrguer para dispositivos móveis (`md:hidden`).
   - **Menu Mobile:** Gaveta/dropdown expansível que exibe os 3 links de navegação. Ao clicar em um link, a rolagem é acionada e o menu é fechado automaticamente.
5. **Conteúdo Principal e Seções no Main (`src/pages/Home.tsx`):**
   - Renderização das seções semânticas `<section id="about">`, `<section id="projects">` e `<section id="experience">`.
   - Aplicação de `scroll-mt-20` (ou `scroll-mt-24`) em cada seção para garantir que o Header fixo não cubra títulos ou conteúdo inicial ao rolar.
   - Conteúdo placeholder (Lorem Ipsum) estruturado com títulos legíveis, cartões de exemplo e espaçamento vertical adequado.
6. **Footer (`src/components/layout/Footer.tsx`):**
   - Rodapé com borda superior contendo o copyright `@2026 João Salvador Neto` e links/placeholders de contato (LinkedIn, Telefone, E-mail).
7. **Integração no TanStack Start (`src/routes/__root.tsx`):**
   - `ThemeProvider` e `LanguageProvider` envolvendo a renderização em `RootDocument`.
   - Estruturação semântica com `<Header />`, `<main className="flex-1">{children}</main>` e `<Footer />`.

---

## 2. Passos de Execução

### Passo 1: Instalação de dependências [Concluído]

- [x] **Ação:** Instalar `react-icons`.
- [x] **Comando:** `npm install react-icons --save`
- [x] **Verificação:** Conferir inclusão no `package.json` e execução de `npm run build`.

### Passo 2: Criação dos Contextos Globais (`ThemeContext` e `LanguageContext`) [Concluído]

- [x] **Arquivos:**
  - `src/contexts/ThemeContext.tsx`
  - `src/contexts/LanguageContext.tsx`
- [x] **Lógica:**
  - `ThemeContext`: Definir tipos (`light`, `dark`, `system`), persistência em estado React, sincronização com a classe `.dark` no elemento `<html>` e listener de preferência do sistema operacional (`prefers-color-scheme`).
  - `LanguageContext`: Definir tipos (`en`, `pt`), estado padrão `'en'`, sincronização com o atributo `lang` da tag `<html>`.
- [x] **Verificação:** Testes de importação e validação de tipos TypeScript sem erros.

### Passo 3: Criação do Componente Dropdown [Concluído]

- [x] **Arquivos:**
  - `src/components/ui/Dropdown.tsx`
- [x] **Lógica:**
  - Componente dropdown genérico com suporte a trigger customizável (ícone ou label), lista de opções com indicação do item ativo, fechamento ao clicar fora (`useRef` + event listener) e acessibilidade via teclado.
- [x] **Verificação:** Renderização visual e teste de alternância de estado de seleção.

### Passo 4: Criação do Header com navegação e responsividade [Concluído]

- [x] **Arquivos:**
  - `src/components/layout/Header.tsx`
- [x] **Lógica:**
  - Layout flexível com três zonas (esquerda, centro, direita).
  - Ícone `GoHomeFill` no botão Home com scroll suave ao topo.
  - Links centrais em desktop (`About`, `Projects`, `Experience`) com scroll suave para as seções correspondentes.
  - Dropdowns de Tema e Idioma à direita.
  - Menu hambúrguer para mobile (`md:hidden`) com controle de abertura/fechamento.
  - Suporte a `prefers-reduced-motion` no comportamento do scroll.
- [x] **Verificação:** Testar comportamento do scroll, layout em telas grandes e colapso no mobile.

### Passo 5: Criação do Footer [Concluído]

- [x] **Arquivos:**
  - `src/components/layout/Footer.tsx`
- [x] **Lógica:**
  - Renderizar rodapé semântico com copyright "@2026 João Salvador Neto" e dados de contato mockados (LinkedIn, telefone e e-mail).
- [x] **Verificação:** Conferir estilização e responsividade em diferentes larguras de viewport.

### Passo 6: Estruturação das seções na página inicial (`Home.tsx`) [Concluído]

- [x] **Arquivos:**
  - `src/pages/Home.tsx`
- [x] **Lógica:**
  - Criar seções semânticas `<section id="about">`, `<section id="projects">` e `<section id="experience">` com `scroll-mt-20`.
  - Inserir conteúdo placeholder mockado com formatação agradável para dar altura e permitir rolagem evidente.
- [x] **Verificação:** Navegar clicando nos botões do Header e verificar se o deslocamento para a seção correspondente respeita o espaçamento da barra de navegação sticky.

### Passo 7: Integração no Root Route (`__root.tsx`) [Concluído]

- [x] **Arquivos:**
  - `src/routes/__root.tsx`
- [x] **Lógica:**
  - Envolver os componentes com `ThemeProvider` e `LanguageProvider`.
  - Integrar `<Header />`, conteúdo principal e `<Footer />`.
- [x] **Verificação:** Executar a aplicação e verificar se a estrutura completa é renderizada sem erros de hidratação.

### Passo 8: Validação e Testes [Concluído]

- [x] **Comandos:**
  - `npm run build`: Garantir que a compilação completa do Vite/TanStack Start e TypeScript ocorre com sucesso.
  - `npx eslint src/`: Verificar que não há erros de lint no código criado.
- [x] **Verificação Manual:** Testar scroll suave no desktop, scroll no mobile com menu hambúrguer, scroll do botão Home, e os seletores nos dropdowns.

---

## 3. Casos de Borda e Mitigação de Riscos

| Risco / Caso de Borda                                 | Mitigação                                                                                                                                    |
| :---------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------- |
| Header fixo encobrindo o título da seção ao navegar   | Uso da classe utilitária do Tailwind `scroll-mt-20` (ou `scroll-mt-24`) em cada `<section id="...">`.                                        |
| Dispositivos com acessibilidade de movimento reduzido | Checagem de `window.matchMedia('(prefers-reduced-motion: reduce)').matches` antes de definir `behavior: 'smooth'` ou `'auto'`.               |
| Hidratação no SSR com classe de tema e idioma         | Definição de defaults estáveis (`dark` e `en`) compatíveis com o HTML inicial do servidor e `suppressHydrationWarning` já existente na raiz. |
| Menu mobile permanecendo aberto após clique           | Função de navegação fecha explicitamente o estado do menu hambúrguer logo após acionar a rolagem.                                            |

---

## 4. Matriz de Rastreabilidade dos Critérios de Aceite

| Critério de Aceite da Spec                                                      | Como será atendido                                                                                                       |
| :------------------------------------------------------------------------------ | :----------------------------------------------------------------------------------------------------------------------- |
| A rota principal (`/`) renderiza a estrutura completa com Header, Main e Footer | Integração de `Header`, `Main` e `Footer` no fluxo da rota raiz (`__root.tsx` e `Home.tsx`).                             |
| O Header possui posicionamento `sticky` e efeito `backdrop-blur`                | Estilizado com `sticky top-0 z-50 backdrop-blur-md bg-background/80 border-b border-border/40`.                          |
| O botão Home à esquerda exibe o ícone `GoHomeFill` e rola para o início         | Botão estilizado com `GoHomeFill` da `react-icons/go` chamando scroll suave para o topo (`window.scrollTo({ top: 0 })`). |
| Em desktop, links centralizados rolam suavemente para as seções                 | Links para `#about`, `#projects` e `#experience` com scroll suave integrado.                                             |
| Em mobile, itens colapsam em menu hambúrguer funcional                          | Menu responsivo com botão hambúrguer para visualizações `< md`.                                                          |
| Lado direito exibe dropdowns para Tema e Idioma                                 | Componentes Dropdown com opções Claro/Escuro/Sistema e Inglês/Português.                                                 |
| Providers de contexto de Tema e Idioma configurados                             | `ThemeProvider` e `LanguageProvider` criados e englobando a aplicação em `__root.tsx`.                                   |
| Seções com IDs, compensação de topo e mock                                      | Seções `#about`, `#projects` e `#experience` com `scroll-mt-20` e conteúdo placeholder estruturado.                      |
| Footer exibe copyright e contatos mockados                                      | Rodapé com texto `@2026 João Salvador Neto` e links para LinkedIn, telefone e e-mail.                                    |
| `react-icons` instalada sem conflitos                                           | Adição formal ao `package.json` via npm.                                                                                 |
| Build e Lint passam com sucesso                                                 | Verificação com `npm run build` e `npm run lint`.                                                                        |
