# Plano de Implementação: Refatoração do Suporte a i18n no Portfólio (refactor-i18n)

Este plano descreve a estratégia detalhada para padronizar e migrar todo o sistema de traduções manuais e condicionais inline do portfólio para a arquitetura i18n baseada em dicionários tipados e na função `t()` do `LanguageContext`.

---

## 1. Descrição do Objetivo e Diagnóstico Atual

### Diagnóstico Atual

1. **Fundação Iniciada:**
   - Foi criada a estrutura inicial em `src/locales/types.ts`, `src/locales/pt.ts` e `src/locales/en.ts` com chaves para `hero` e `nav`.
   - O `LanguageContext.tsx` implementa `t(key: TranslationKey)` utilizando inferência recursiva de tipos literais (`Paths<Dictionary>`), garantindo checagem estática em tempo de compilação.
   - Apenas o título e subtítulo do Hero em `src/pages/Home.tsx` estão consumindo `t()`.
2. **Débito de Traduções Manuais:**
   - `src/components/layout/Header.tsx`: links de navegação utilizam `labelEn` e `labelPt`, opções de tema usam ternários `language === 'pt'`, e atributos de acessibilidade (`aria-label`) repetem verificações inline.
   - `src/components/layout/SectionDots.tsx`: lista de seções possui `labelPt` e `labelEn`, com ternários para tooltips e `aria-label`.
   - `src/components/layout/ScrollDownButton.tsx`: rótulo acessível com ternário inline.
   - `src/components/layout/Footer.tsx`: texto de copyright com ternário inline.
   - `src/pages/Home.tsx`: seções About, Projects e Experience possuem dezenas de verificações `isPt ? ... : ...`, incluindo interpolações de strings manuais (ex.: `Preview do Projeto 0${item}`).

### Objetivo da Refatoração

- Consolidar a tipagem e os dicionários em `src/locales/` cobrindo 100% dos textos do portfólio (`nav`, `theme`, `hero`, `about`, `projects`, `experience`, `footer`, `aria`).
- Evoluir o `LanguageContext.tsx` adicionando suporte a interpolação simples de parâmetros (`{{param}}`) e leitura segura de nós aninhados.
- Eliminar completamente verificações manuais de idioma (`isPt`, `language === 'pt'`, `labelPt`/`labelEn`) em todos os componentes.
- Garantir 100% de type-safety sem regressões de build (`npm run build`) ou lint (`npm run lint`).

---

## 2. Decisões Técnicas e Arquiteturais

### 2.1 Suporte a Interpolação na Função `t()`

Alguns textos dinâmicos precisam de injeção de variáveis (por exemplo: `aria.scrollToSection` com o nome da seção, e `projects.cardPreview` com o número do projeto).

- Em vez de concatenar manualmente ou trazer bibliotecas externas pesadas, a função `t()` receberá um parâmetro opcional de variáveis:
  ```typescript
  t: (key: TranslationKey, params?: Record<string, string | number>) => string
  ```
- A substituição substituirá tokens no formato `{{nomeDaVariavel}}` de forma declarativa e previsível.
- A navegação pelas propriedades do dicionário verificará se o nó intermediário é um objeto válido, evitando falhas em tempo de execução caso uma chave não exista.

### 2.2 Estrutura do Dicionário (`Dictionary`)

A interface `Dictionary` será organizada por domínio de uso:

- `nav`: rótulos dos links de navegação (`home`, `about`, `projects`, `experience`).
- `theme`: opções do alternador de tema (`light`, `dark`, `system`).
- `hero`: badge de status, título principal e subtítulo.
- `about`: título da seção e os 3 parágrafos explicativos.
- `projects`: título da seção, descrição geral e templates dos cards (`cardPreview`, `cardTitle`, `cardDescription`).
- `experience`: título da seção, descrição geral e itens estruturados por ID (`senior`, `fullstack`, `frontend`) contendo `role`, `period` e `description`.
- `footer`: texto de direitos autorais (`allRightsReserved`).
- `aria`: rótulos de acessibilidade padronizados (`backToTop`, `mainNav`, `mobileNav`, `selectTheme`, `selectLanguage`, `openMenu`, `closeMenu`, `scrollNext`, `sectionIndicator`, `scrollToSection`).

### 2.3 Preservação de Dados Estáticos em Componentes

Dados neutros (que não mudam entre idiomas, como nomes de empresas `Tech Solutions Inc.`, links sociais e IDs de seção) permanecerão nos componentes ou em configurações limpas, enquanto todos os textos traduzíveis serão obtidos via `t()`.

---

## 3. Plano Detalhado de Implementação por Etapas

### Etapa 1: Atualização dos Tipos e Dicionários em `src/locales/`

**Arquivos envolvidos:**

- `src/locales/types.ts`
- `src/locales/pt.ts`
- `src/locales/en.ts`

**Ações:**

1. Em `src/locales/types.ts`, definir interfaces completas:
   - `NavTexts`: `home`, `about`, `projects`, `experience`
   - `ThemeTexts`: `light`, `dark`, `system`
   - `HeroTexts`: `badge`, `title`, `subtitle`
   - `AboutTexts`: `title`, `paragraph1`, `paragraph2`, `paragraph3`
   - `ProjectsTexts`: `title`, `description`, `cardPreview`, `cardTitle`, `cardDescription`
   - `ExperienceItemTexts`: `role`, `period`, `description`
   - `ExperienceTexts`: `title`, `description`, `items: { senior: ExperienceItemTexts; fullstack: ExperienceItemTexts; frontend: ExperienceItemTexts }`
   - `FooterTexts`: `allRightsReserved`
   - `AriaTexts`: `backToTop`, `mainNav`, `mobileNav`, `selectTheme`, `selectLanguage`, `openMenu`, `closeMenu`, `scrollNext`, `sectionIndicator`, `scrollToSection`
   - Unificar na interface `Dictionary`.
2. Em `src/locales/pt.ts`, fornecer todos os textos em Português (pt-BR).
3. Em `src/locales/en.ts`, fornecer todos os textos correspondentes em Inglês (en).

**Verificação da Etapa:**
Executar `npm run build` para garantir que os dicionários `pt` e `en` satisfaçam rigorosamente o contrato da interface `Dictionary`.

---

### Etapa 2: Aprimoramento do `LanguageContext.tsx`

**Arquivos envolvidos:**

- `src/contexts/LanguageContext.tsx`

**Ações:**

1. Atualizar a assinatura da função `t` na interface `LanguageContextValue`:
   ```typescript
   t: (key: TranslationKey, params?: Record<string, string | number>) => string
   ```
2. Refatorar o `useCallback` de `t`:
   - Resolver chaves divididas por ponto (`key.split('.')`) garantindo que cada passo verifique se o acumulador é um objeto válido.
   - Se encontrar uma string, aplicar substituição de parâmetros caso `params` seja fornecido:
     ```typescript
     let text = typeof value === 'string' ? value : key
     if (params) {
       Object.entries(params).forEach(([paramKey, paramVal]) => {
         text = text.replaceAll(`{{${paramKey}}}`, String(paramVal))
       })
     }
     return text
     ```
   - Caso o valor não seja uma string, retornar a própria `key` como fallback seguro.

**Verificação da Etapa:**
Testar compilação e inferência de tipos de chaves e parâmetros.

---

### Etapa 3: Refatoração dos Componentes de Layout

**Arquivos envolvidos:**

- `src/components/layout/Header.tsx`
- `src/components/layout/SectionDots.tsx`
- `src/components/layout/ScrollDownButton.tsx`
- `src/components/layout/Footer.tsx`

**Ações:**

1. `src/components/layout/Header.tsx`:
   - Importar `TranslationKey` se necessário.
   - Substituir `navLinks` por estrutura com `id: SectionId` e `labelKey: TranslationKey`:
     - `'about' -> 'nav.about'`
     - `'projects' -> 'nav.projects'`
     - `'experience' -> 'nav.experience'`
   - Substituir `themeOptions` para usar `t('theme.light')`, `t('theme.dark')`, `t('theme.system')`.
   - Substituir todos os `aria-label` inline por `t('aria.backToTop')`, `t('aria.mainNav')`, `t('aria.selectTheme')`, `t('aria.selectLanguage')`, `t('aria.openMenu')`, `t('aria.closeMenu')`, `t('aria.mobileNav')`.
2. `src/components/layout/SectionDots.tsx`:
   - Atualizar a constante `SECTIONS` para mapear `id` para `labelKey`:
     - `'hero' -> 'nav.home'`
     - `'about' -> 'nav.about'`
     - `'projects' -> 'nav.projects'`
     - `'experience' -> 'nav.experience'`
   - Usar `t('aria.sectionIndicator')` e `t('aria.scrollToSection', { section: sectionLabel })`.
   - Remover variável local `isPt`.
3. `src/components/layout/ScrollDownButton.tsx`:
   - Substituir a condicional `language === 'pt'` por `t('aria.scrollNext')`.
4. `src/components/layout/Footer.tsx`:
   - Substituir a condicional `language === 'pt'` por `t('footer.allRightsReserved')`.

**Verificação da Etapa:**
Executar `npm run build` e inspecionar visualmente os componentes de navegação e rodapé.

---

### Etapa 4: Refatoração da Página Principal `src/pages/Home.tsx`

**Arquivos envolvidos:**

- `src/pages/Home.tsx`

**Ações:**

1. Hero:
   - Substituir badge por `{t('hero.badge')}`.
2. About:
   - Substituir título por `{t('about.title')}`.
   - Substituir os 3 parágrafos por `{t('about.paragraph1')}`, `{t('about.paragraph2')}`, `{t('about.paragraph3')}`.
3. Projects:
   - Substituir título por `{t('projects.title')}` e descrição por `{t('projects.description')}`.
   - No loop dos projetos:
     - `previewText={t('projects.cardPreview', { number: \`0\${item}\` })}`
     - `title={t('projects.cardTitle', { number: item })}`
     - `description={t('projects.cardDescription')}`
4. Experience:
   - Substituir título por `{t('experience.title')}` e descrição por `{t('experience.description')}`.
   - Definir `experiences` como lista de itens com `id: 'senior' | 'fullstack' | 'frontend'` e `company: string`.
   - No loop de renderização do `ExperienceCard`:
     - `role={t(\`experience.items.\${exp.id}.role\`)}`
     - `company={exp.company}`
     - `period={t(\`experience.items.\${exp.id}.period\`)}`
     - `description={t(\`experience.items.\${exp.id}.description\`)}`
5. Limpeza:
   - Remover variável `isPt` e imports não utilizados.

**Verificação da Etapa:**
Executar `npm run build` e `npm run lint`.

---

## 4. Casos de Borda e Mitigação de Riscos

| Risco / Caso de Borda                                             | Mitigação                                                                                                                                                                       |
| ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Chave de tradução inexistente ou erro de digitação**            | A tipagem estática `TranslationKey = Paths<Dictionary>` impede compilação com chaves inválidas. Em tempo de execução, `t()` retorna a própria chave sem quebrar a renderização. |
| **Interpolação com parâmetro não fornecido**                      | A expressão regular / `replaceAll` só substitui parâmetros existentes no objeto `params`. Tokens não preenchidos permanecem legíveis para depuração.                            |
| **Sincronização entre idiomas (chaves ausentes em `pt` ou `en`)** | Como `pt` e `en` são estritamente tipados como `: Dictionary`, qualquer chave faltante em um dos arquivos gerará erro imediato de tipagem no TypeScript.                        |
| **Re-render excessivo ao alternar idioma**                        | O objeto de contexto é memoizado com `useMemo(() => ({ language, setLanguage, t }), [language, t])` e `t` possui dependência única de `[language]`.                             |

---

## 5. Plano de Verificação

### 5.1 Verificação Automatizada

- `npm run lint`: Checagem completa de ESLint sem alertas nem erros.
- `npm run build`: Compilação de produção e tipagem estática do Vite + TypeScript sem erros.

### 5.2 Verificação Manual

1. Iniciar o servidor dev (`npm run dev`) e acessar o portfólio.
2. Alternar entre **English** e **Português** no dropdown de idiomas do Header:
   - Verificar se todos os textos do Hero mudam imediatamente.
   - Verificar se os links da barra de navegação no desktop e no menu mobile atualizam.
   - Verificar se as opções do dropdown de temas mudam entre Light/Dark/System e Claro/Escuro/Sistema.
   - Verificar os tooltips nos SectionDots laterais.
   - Verificar títulos e textos das seções About, Projects e Experience.
   - Verificar texto de copyright no Footer.
3. Inspecionar o DOM no DevTools:
   - Verificar se a tag `<html lang="...">` atualiza para `pt-BR` e `en`.
   - Verificar se todos os `aria-label` nos botões (Home, Menu, Dropdowns, ScrollDown) refletem o idioma ativo.
