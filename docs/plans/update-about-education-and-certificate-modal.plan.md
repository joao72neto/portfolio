# Plano de Implementação: Atualização de Textos e Tecnologias (Fatec & SENAI) e Imagem do Certificado TOEIC

Este plano descreve as modificações a serem realizadas na seção "Sobre" (`src/pages/About.tsx`), nos dicionários de internacionalização (`src/locales/pt.ts`, `src/locales/en.ts`, `src/locales/types.ts`) e nos modais correspondentes (`EducationModalContent.tsx` e `CertificateModalContent.tsx`). As mudanças contemplam a reformulação dos resumos acadêmicos em dois parágrafos, a atualização das tecnologias abordadas e a inclusão da foto do certificado TOEIC (`public/toeic.jpeg`) com suporte completo a internacionalização (i18n) para alt e legenda.

---

## 1. Diagnóstico do Estado Atual

1. **Estrutura de Descrição Monolítica:**
   - Atualmente, `EducationItemTexts` possui um único campo `description: string`, e `EducationModalContent` renderiza apenas uma tag `<p>`.
   - Textos longos formam um bloco denso e pouco agradável para leitura, distante da experiência planejada pelo usuário.
2. **Listas de Tecnologias Desatualizadas em `About.tsx`:**
   - `fatecTechnologies`: continha tecnologias como TypeScript, PostgreSQL e Docker, que não foram o foco da graduação. Devem ser atualizadas para: C, Java, Spring, React, Oracle, SQL, Git, Node, Python e PowerBI.
   - `senaiTechnologies`: continha C# e Git. Devem ser atualizadas para focar nas tecnologias abordadas: Python, JavaScript, Java, HTML, CSS3 e MySQL.
3. **Ausência de Imagem e Textos de i18n no Modal de Certificado:**
   - O `CertificateModalContent` renderiza apenas título, emissor, ano, score, nível e descrição em texto.
   - O arquivo `public/toeic.jpeg` (foto oficial do certificado TOEIC) já se encontra na raiz pública, mas ainda não é exibido no modal.
   - Qualquer legenda fixa em português como *"Clique na imagem para visualizar em alta resolução"* ficaria descontextualizada ao alternar o idioma para inglês, demandando inclusão no dicionário de traduções.

---

## 2. Abordagem Técnica e Decisões de Design

### 2.1 Estrutura de Dois Parágrafos no i18n (`types.ts`, `pt.ts`, `en.ts`)
Para garantir compatibilidade com `Paths<Dictionary>` e o hook `useLanguage().t`:
- Atualizar a interface `EducationItemTexts`:
  ```typescript
  export interface EducationItemTexts {
    institution: string
    degree: string
    period: string
    status: string
    paragraph1: string
    paragraph2: string
    technologiesTitle: string
  }
  ```
- Atualizar `src/locales/pt.ts` e `src/locales/en.ts` com os dois parágrafos exatos fornecidos pelo usuário para Fatec e SENAI.

### 2.2 Suporte a Múltiplos Parágrafos em `EducationModalContent.tsx`
- Atualizar `EducationModalContentProps` para aceitar `paragraphs: string[]`.
- No JSX, iterar sobre `paragraphs` com `flex flex-col gap-3`, aplicando tipografia e espaçamento consistentes:
  ```tsx
  <div className="flex flex-col gap-3">
    {paragraphs.map((paragraph, index) => (
      <p
        key={index}
        className="text-sm sm:text-base text-muted-foreground leading-relaxed text-justify"
      >
        {paragraph}
      </p>
    ))}
  </div>
  ```

### 2.3 Internacionalização Completa do Certificado (`CertificateItemTexts`)
Para suportar legenda e acessibilidade nos dois idiomas:
- Atualizar `CertificateItemTexts` em `src/locales/types.ts`:
  ```typescript
  export interface CertificateItemTexts {
    title: string
    issuer: string
    date: string
    score: string
    level: string
    description: string
    imageAlt: string
    imageCaption: string
  }
  ```
- **Dicionário PT (`src/locales/pt.ts`):**
  - `imageAlt`: `"Certificado oficial TOEIC® Listening and Reading de João Salvador Neto"`
  - `imageCaption`: `"Clique na imagem para visualizar em alta resolução"`
- **Dicionário EN (`src/locales/en.ts`):**
  - `imageAlt`: `"Official TOEIC® Listening and Reading certificate of João Salvador Neto"`
  - `imageCaption`: `"Click on the image to view in high resolution"`

### 2.4 Atualização das Listas de Tecnologias (`About.tsx`)
- **Fatec (`fatecTechnologies`):**
  - C (`SiC`)
  - Java (`BiLogoJava`)
  - Spring (`BiLogoSpringBoot`)
  - React (`FaReact`)
  - Oracle (`GrOracle`)
  - SQL (`TbSql`)
  - Git (`BiLogoGit`)
  - Node (`BiLogoNodejs`)
  - Python (`BiLogoPython`)
  - PowerBI (`LuChartColumn`)
- **SENAI (`senaiTechnologies`):**
  - Python (`BiLogoPython`)
  - JavaScript (`BiLogoJavascript`)
  - Java (`BiLogoJava`)
  - HTML (`BiLogoHtml5`)
  - CSS3 (`BiLogoCss3`)
  - MySQL (`SiMysql`)

> [!NOTE]
> As tecnologias marcadas pelo usuário como "Não abordadas" (TypeScript, PostgreSQL, Docker na Fatec; C# e Git no SENAI) foram removidas das listas, mantendo na vitrine do modal apenas as tecnologias efetivamente trabalhadas no curso.

### 2.5 Exibição da Imagem no `CertificateModalContent.tsx`
- Adicionar propriedades opcionais `imageUrl?: string`, `imageAlt?: string` e `imageCaption?: string` em `CertificateModalContentProps`.
- Logo abaixo da descrição, renderizar a imagem contida em um card elegante com borda, cantos arredondados e suporte a clique para abrir em resolução máxima em nova aba:
  ```tsx
  {imageUrl && (
    <div className="mt-4 flex flex-col gap-2">
      <div className="overflow-hidden rounded-xl border border-border/60 bg-muted/20">
        <a
          href={imageUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="block cursor-zoom-in"
          title={imageCaption ?? imageAlt ?? title}
        >
          <img
            src={imageUrl}
            alt={imageAlt ?? title}
            className="w-full h-auto object-contain rounded-lg hover:scale-[1.01] transition-transform duration-200"
            loading="lazy"
          />
        </a>
      </div>
      {imageCaption && (
        <span className="text-xs text-muted-foreground/70 italic text-center">
          {imageCaption}
        </span>
      )}
    </div>
  )}
  ```
- Em `About.tsx`, passar `imageUrl="/toeic.jpeg"`, `imageAlt={t('about.certificates.toeic.imageAlt')}` e `imageCaption={t('about.certificates.toeic.imageCaption')}` na chamada do modal.

---

## 3. Passos de Implementação

### Passo 1: Atualizar Tipos e Dicionários de Tradução
- Em `src/locales/types.ts`:
  - `EducationItemTexts`: substituir `description` por `paragraph1` e `paragraph2`.
  - `CertificateItemTexts`: adicionar `imageAlt` e `imageCaption`.
- Em `src/locales/pt.ts` e `src/locales/en.ts`: preencher os textos em português e inglês para `fatec`, `senai` e `toeic`.

### Passo 2: Atualizar `EducationModalContent.tsx`
- Alterar interface de props para `paragraphs: string[]`.
- Renderizar os parágrafos com espaçamento vertical entre eles (`flex flex-col gap-3`).

### Passo 3: Atualizar `CertificateModalContent.tsx`
- Adicionar `imageUrl?: string`, `imageAlt?: string` e `imageCaption?: string` nas props.
- Inserir o bloco de exibição da imagem e legenda internacionalizada abaixo da descrição.

### Passo 4: Atualizar `src/pages/About.tsx`
- Importar novos ícones necessários (`SiC`, `GrOracle`, `TbSql`, `BiLogoNodejs`, `BiLogoPython`, `LuChartColumn`).
- Atualizar os arrays `fatecTechnologies` e `senaiTechnologies`.
- Atualizar `handleOpenFatecDetails`, `handleOpenSenaiDetails` e `handleOpenToeicDetails` passando as novas props (`paragraphs`, `imageUrl`, `imageAlt`, `imageCaption`).

---

## 4. Verificação e Testes

1. **Lint e Build:**
   - `npm run lint` para validação de tipagem estrita de caminhos do i18n, lint e boas práticas.
   - `npm run build` para checagem de integridade do bundle Vite e SSR.
2. **Validação Visual no Navegador:**
   - Clicar no card da Fatec: conferir título, subtítulo, os dois parágrafos bem espaçados e as 10 tecnologias abordadas com seus respectivos ícones.
   - Clicar no card do SENAI: conferir título, subtítulo, os dois parágrafos e as 6 tecnologias abordadas com ícones.
   - Clicar no card do TOEIC: conferir descrição, imagem do certificado `toeic.jpeg` e a legenda internacionalizada.
   - Alternar idioma (PT/EN): confirmar que os resumos e a legenda da imagem são traduzidos corretamente ("Clique na imagem para visualizar em alta resolução" <-> "Click on the image to view in high resolution").
