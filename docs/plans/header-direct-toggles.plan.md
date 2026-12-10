# Plano de Implementação: Toggles Diretos de Tema e Idioma no Header (header-direct-toggles)

Este plano detalha a substituição dos componentes `Dropdown` de tema e idioma em [Header.tsx](file:///home/joao72neto/coding/portfolio/src/components/layout/Header.tsx) por botões de alternância direta (um clique), além da simplificação do contexto de tema e remoção do componente `Dropdown` não mais utilizado.

---

## 1. Objetivo e Contexto

Atualmente, o `Header` utiliza dois `Dropdown`s (`src/components/ui/Dropdown.tsx`) para selecionar tema (`light`, `dark`, `system`) e idioma (`en`, `pt`). Como há apenas duas opções reais desejadas em cada controle, abrir um menu suspenso para escolher a outra opção adiciona um clique desnecessário e torna a interação menos intuitiva.

Com a mudança:
- **Tema:** alterna diretamente entre `'light'` e `'dark'` com um clique, exibindo apenas o ícone correspondente (`Sun` / `Moon`).
- **Idioma:** alterna diretamente entre `'en'` e `'pt'` com um clique, exibindo o ícone `Globe` acompanhado da sigla do idioma ativo (`EN` / `PT`).
- **`Dropdown.tsx`:** removido do projeto por não possuir outros consumidores.

---

## 2. Abordagem Técnica e Decisões

1. **Simplificação do `ThemeContext.tsx` para 2 estados (`'light' | 'dark'`):**
   - Remover `'system'` do tipo `Theme` e o listener `window.matchMedia('(prefers-color-scheme: dark)')`.
   - Manter `resolvedTheme` no `ThemeContextValue` (igual a `theme`) para preservar 100% de compatibilidade com os consumidores existentes (`__root.tsx`, `ProjectCard.tsx`, `FeaturedProjectCard.tsx`, `ProjectDetails.tsx`) sem alterações fora do escopo.
   - Expor `toggleTheme: () => void` no contexto para encapsular a alternância `dark ↔ light`.

2. **Botões de Toggle Direto no `Header.tsx`:**
   - **Toggle de Tema:** botão quadrado `h-9 w-9` (mesma altura e linguagem visual dos botões Home e Hambúrguer), exibindo `<Moon className="h-4 w-4" />` quando `theme === 'dark'` e `<Sun className="h-4 w-4" />` quando `theme === 'light'`.
   - **Toggle de Idioma:** botão compacto `h-9 px-2.5` com `gap-1.5`, exibindo `<Globe className="h-4 w-4" />` e a sigla em caixa alta (`EN` ou `PT`) correspondente ao `language` atual.
   - **Acessibilidade:** ambos os botões usam `type="button"`, `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring`, e `aria-label` dinâmico descrevendo a ação que o clique executará (ex.: `"Switch to light mode"` quando em modo escuro).
   - **Estilo:** composição exclusiva via `clsx` dividida em grupos lógicos, conforme `AGENTS.md`.

3. **Atualização de Chaves i18n (`src/locales/`):**
   - Remover `theme.system` (e, opcionalmente, manter `theme.light`/`theme.dark` apenas se necessário — como não há mais dropdown exibindo esses textos, podemos remover `ThemeTexts` ou mantê-lo enxuto; remover `system` evita chaves mortas).
   - Substituir `aria.selectTheme` e `aria.selectLanguage` por chaves descritivas de ação direta:
     - `aria.switchToLight` (`"Switch to light mode"` / `"Mudar para modo claro"`)
     - `aria.switchToDark` (`"Switch to dark mode"` / `"Mudar para modo escuro"`)
     - `aria.switchToPortuguese` (`"Switch language to Portuguese"` / `"Mudar idioma para Português"`)
     - `aria.switchToEnglish` (`"Switch language to English"` / `"Mudar idioma para Inglês"`)

4. **Remoção de `src/components/ui/Dropdown.tsx`:**
   - Verificado via busca no código que `Header.tsx` é o único importador de `Dropdown`. Após atualizar o `Header.tsx`, o arquivo pode ser excluído com segurança.

---

## 3. Passos de Execução

### Passo 1: Simplificar `src/contexts/ThemeContext.tsx`
- **Arquivo:** `src/contexts/ThemeContext.tsx`
- **Lógica:**
  - Alterar `export type Theme = 'light' | 'dark'`.
  - Remover o estado separado de `resolvedTheme` (derivando `resolvedTheme: theme` diretamente) e o bloco `if (theme === 'system')`.
  - Adicionar `toggleTheme` usando `setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))`.
  - Manter o `useEffect` que adiciona/remove a classe `'dark'` em `document.documentElement`.
- **Verificação:** conferência estática dos tipos e consumidores de `resolvedTheme`.

### Passo 2: Atualizar Dicionários e Tipos de Tradução
- **Arquivos:**
  - `src/locales/types.ts`
  - `src/locales/en.ts`
  - `src/locales/pt.ts`
- **Lógica:**
  - Em `ThemeTexts` / `theme`: remover `system` (não utilizado).
  - Em `AriaTexts` / `aria`: substituir `selectTheme` e `selectLanguage` por `switchToLight`, `switchToDark`, `switchToPortuguese`, `switchToEnglish`.
- **Verificação:** garantir paridade exata entre `types.ts`, `en.ts` e `pt.ts`.

### Passo 3: Substituir os Dropdowns pelos Toggles no `Header.tsx`
- **Arquivo:** `src/components/layout/Header.tsx`
- **Lógica:**
  - Remover imports de `Dropdown`, `DropdownOption`, `Monitor`, `Theme`, `Language`.
  - Obter `{ theme, toggleTheme }` de `useTheme()`.
  - Remover `themeOptions`, `languageOptions` e `currentThemeIcon`.
  - Criar `handleToggleLanguage = () => setLanguage(language === 'en' ? 'pt' : 'en')`.
  - Substituir o `<Dropdown>` de tema por um `<button>` `h-9 w-9` que chama `toggleTheme` e renderiza `<Moon className="h-4 w-4" />` ou `<Sun className="h-4 w-4" />`.
  - Substituir o `<Dropdown>` de idioma por um `<button>` `h-9 px-2.5` que chama `handleToggleLanguage` e renderiza `<Globe className="h-4 w-4" />` + `<span>{language.toUpperCase()}</span>`.
- **Verificação:** checar alinhamento vertical (`h-9`), espaçamento (`gap-2`) e foco por teclado.

### Passo 4: Remover `src/components/ui/Dropdown.tsx`
- **Arquivo:** `[DELETE] src/components/ui/Dropdown.tsx`
- **Lógica:** excluir o arquivo após a remoção de todas as referências no `Header.tsx`.
- **Verificação:** confirmar via busca (`grep`) que nenhuma referência a `Dropdown` permanece em `src/`.

### Passo 5: Validação Automatizada e Manual
- **Comandos:**
  - `npm run lint` — garantir zero erros/avisos de ESLint (incluindo imports não utilizados).
  - `npm run build` — garantir compilação TypeScript (`tsc`) e bundle Vite sem erros.
- **Verificação Manual (`npm run dev`):**
  - Clicar no botão de tema no Header e verificar alternância imediata entre modo claro e escuro (incluindo classe `.dark` no `<html>` e troca do ícone `Moon`/`Sun`).
  - Clicar no botão de idioma no Header e verificar alternância imediata entre `EN` e `PT` (atualização dos textos da página e atributo `lang` do `<html>`).
  - Testar em viewport mobile e desktop para confirmar alinhamento `h-9` com os botões Home e Hambúrguer.

---

## 4. Casos de Borda e Riscos

1. **Consumidores de `resolvedTheme`:** Componentes como `Background`, `ProjectCard`, `FeaturedProjectCard` e `ProjectDetails` lêem `resolvedTheme` de `useTheme()`. Mantê-lo no contexto com o mesmo valor de `theme` evita quebras e mantém a interface retrocompatível.
2. **Alinhamento no Header:** Usar `h-9` em ambos os novos botões garante alinhamento uniforme com o botão Home (`h-9 w-9`) e o botão Hambúrguer (`h-9 w-9`) no mobile.
3. **Contraste e Feedback de Hover/Focus:** Reutilizar os mesmos tokens visuais (`border-border/60 bg-background/60`, `hover:bg-accent hover:text-accent-foreground`, `focus-visible:ring-2 focus-visible:ring-ring`) mantém consistência visual com os demais botões do `Header`.
