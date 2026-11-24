# Plano de Implementação: Estrutura dos Modais de Detalhes de Formação e Certificação (About)

Este plano estabelece a estratégia técnica para substituir o conteúdo placeholder (`"Detalhes adicionais em breve..."`) nos modais acionados pelos cards de Formação Acadêmica e Certificação em `src/pages/About.tsx`, implementando componentes dedicados dentro de `src/components/sections/modals/`, estruturados, acessíveis e totalmente integrados ao sistema de internacionalização (i18n). Além disso, corrige os dados de status da Fatec (formação concluída) e o nível do TOEIC (`CEFR B2`).

---

## 1. Descrição do Objetivo

Ao clicar nos cards de Formação (Fatec e SENAI) ou no card da Certificação TOEIC na página **Sobre** (`src/pages/About.tsx`), a função `handleOpenDetails` atualmente renderiza apenas o título centralizado com uma mensagem genérica de "Detalhes adicionais em breve...".

O objetivo é estruturar o conteúdo desses modais e atualizar os dados cadastrais:
1. **Ajuste de Dados no Card e Dicionários (i18n)**:
   - **Fatec**: Atualizar o status de "Graduação Tecnológica em Andamento" para **"Graduação Tecnológica Concluída"** (`Higher Education Completed` no inglês).
   - **TOEIC**: Atualizar o nível de "CEFR C1" para **"CEFR B2"**.
2. **Estrutura dos Modais em `src/components/sections/modals/`**:
   - Criar diretório específico `src/components/sections/modals/` para centralizar os conteúdos de modais da seção About e futuros modais da aplicação.
   - **Formação (`EducationModalContent.tsx`)**: Header com título da instituição, subtítulo com curso/grau e período dispostos verticalmente ("um abaixo do outro"), além da tag de status concluído; descrição detalhada com projetos e atividades acadêmicas; lista de badges de tecnologias (`TechBadge`).
   - **Certificação (`CertificateModalContent.tsx`)**: Header com título da certificação, subtítulo (emissor e ano) e badges de Score (`Score: 920/990`) e Nível (`CEFR B2`); descrição explicando o exame TOEIC, como funciona a prova e a proficiência profissional B2. Não utiliza badges de tecnologias.
3. **Internacionalização completa (i18n)**:
   - Estender os tipos em `src/locales/types.ts` e adicionar as descrições e títulos em `src/locales/pt.ts` e `src/locales/en.ts`.

---

## 2. Decisões Técnicas e Arquiteturais

### 2.1 Organização de Pastas (`src/components/sections/modals/`)
Para manter a arquitetura limpa, escalável e preparada para novos modais futuros:
- Criar a pasta `src/components/sections/modals/`.
- `EducationModalContent.tsx`: conteúdo para formação acadêmica (reutilizável para Fatec e SENAI).
- `CertificateModalContent.tsx`: conteúdo para certificações (TOEIC).

**Benefícios:**
- Separação clara de responsabilidades: cards em `sections/`, conteúdos de modais em `sections/modals/` e primitivas visuais em `ui/`.
- Facilita a adição de novos modais futuramente (projetos, certificações adicionais, experiências).

### 2.2 Estrutura do Header Vertical
Conforme solicitado pelo usuário, as informações do header ficam dispostas verticalmente:
```
[Título da Instituição / Certificação]
[Subtítulo / Grau Acadêmico / Emissor]
[Período / Ano]
[Pills de Status / Score]
```
Utilizaremos `flex flex-col gap-1 sm:gap-1.5` com tipografia consistente com o design system:
- Título: `text-xl sm:text-2xl font-bold text-foreground` (com `pr-8` para não colidir com o botão `X` do modal).
- Subtítulo: `text-sm sm:text-base font-medium text-primary`.
- Período / Metadados: `text-xs sm:text-sm font-mono text-muted-foreground`.
- Status / Score / Level: tags no padrão já utilizado nos cards (`bg-primary/10`, `bg-muted/60`, bordas sutis).

### 2.3 Atualização dos Dicionários de Internacionalização (`src/locales/`)
Para garantir compatibilidade com `Paths<Dictionary>` em `LanguageContext.tsx`:
- Atualizar `fatec.status`:
  - PT: `"Graduação Tecnológica Concluída"`
  - EN: `"Higher Education Completed"`
- Atualizar `toeic.level`:
  - PT & EN: `"CEFR B2"`
- Adicionar `description` e `technologiesTitle` em `EducationItemTexts`.
- Adicionar `description` em `CertificateItemTexts`.

---

## 3. Revisão do Usuário e Pontos de Decisão

> [!NOTE]
> **Status Fatec e Nível TOEIC Ajustados**:
> - Fatec: status ajustado para graduação concluída.
> - TOEIC: nível ajustado para CEFR B2 (score 920/990). O texto explicativo abordará as habilidades de compreensão auditiva e leitura no ambiente de trabalho e negócios nesse patamar.

> [!NOTE]
> **Localização dos Componentes**:
> - Os novos componentes serão criados em `src/components/sections/modals/`.

---

## 4. Mudanças Propostas

### Internacionalização (`src/locales/`)

#### [MODIFY] `src/locales/types.ts`
Adicionar campos de descrição e títulos de tecnologias para formações e certificações:

```typescript
export interface EducationItemTexts {
  institution: string
  degree: string
  period: string
  status: string
  description: string
  technologiesTitle: string
}

export interface CertificateItemTexts {
  title: string
  issuer: string
  date: string
  score: string
  level: string
  description: string
}
```

#### [MODIFY] `src/locales/pt.ts` & `src/locales/en.ts`
1. Atualizar Fatec status:
   - `pt.ts`: `status: 'Graduação Tecnológica Concluída'`
   - `en.ts`: `status: 'Higher Education Completed'`
2. Atualizar TOEIC level:
   - `pt.ts`: `level: 'CEFR B2'`
   - `en.ts`: `level: 'CEFR B2'`
3. Adicionar `description` e `technologiesTitle`:
   - **Fatec**: Descrição detalhando a formação em ADS (engenharia de software, modelagem de banco de dados, desenvolvimento full stack, arquitetura e metodologias ágeis).
   - **SENAI**: Descrição da formação técnica (lógica de programação, desenvolvimento de sistemas, versionamento e fundamentos web).
   - **TOEIC**: Descrição detalhada do exame da ETS, pontuação obtida (920/990), formato de avaliação (Listening and Reading) e proficiência profissional de nível B2 para comunicação eficaz em ambientes corporativos globais.

---

### Componentes de Seção (`src/components/sections/modals/`)

#### [NEW] `src/components/sections/modals/EducationModalContent.tsx`
Componente contendo:
- Props:
  - `institution: string`
  - `degree: string`
  - `period: string`
  - `status?: string`
  - `description: string`
  - `technologiesTitle: string`
  - `technologies: Array<{ name: string; icon?: React.ReactNode }>`
- Header com alinhamento vertical:
  - Título (`institution`)
  - Subtítulo (`degree`)
  - Período (`period`)
  - Tag de status (`status`)
- Divisor sutil (`border-b border-border/40`)
- Descrição formatada
- Subtítulo de tecnologias e lista de `TechBadge` com `role="list"`
- Estilização com `clsx` separando layout, tipografia e cores conforme as regras do projeto.

#### [NEW] `src/components/sections/modals/CertificateModalContent.tsx`
Componente contendo:
- Props:
  - `title: string`
  - `issuer: string`
  - `date: string`
  - `score?: string`
  - `level?: string`
  - `description: string`
- Header com alinhamento vertical:
  - Título (`title`)
  - Subtítulo / Emissor e data (`issuer` • `date`)
  - Badges de Score (`Score: 920/990`) e Nível (`CEFR B2`)
- Divisor sutil (`border-b border-border/40`)
- Descrição detalhando o exame TOEIC, funcionamento e proficiência B2 no ambiente corporativo internacional.

---

### Página Sobre (`src/pages/About.tsx`)

#### [MODIFY] `src/pages/About.tsx`
- Importar `EducationModalContent` e `CertificateModalContent` de `#/components/sections/modals/...`.
- Definir lista de tecnologias para a Fatec (React, TypeScript, Java, Spring Boot, PostgreSQL, Docker, Git) e para o SENAI.
- Atualizar os callbacks `onClick` dos cards:
  - Card Fatec: abre `EducationModalContent` com dados da Fatec e badges de ADS.
  - Card SENAI: abre `EducationModalContent` com dados do SENAI e badges técnicos.
  - Card TOEIC: abre `CertificateModalContent` com dados do TOEIC.

---

## 5. Plano de Execução Passo a Passo

```mermaid
flowchart TD
    Step1["1. Atualizar tipos e dados de i18n (types.ts, pt.ts, en.ts) - status Fatec e level B2"]
    Step2["2. Criar pasta /sections/modals e EducationModalContent.tsx com header vertical, descrição e TechBadges"]
    Step3["3. Criar CertificateModalContent.tsx em /sections/modals com header vertical, score pills e descrição"]
    Step4["4. Integrar componentes ao About.tsx conectando os cards ao ModalContext"]
    Step5["5. Executar verificações de compilação, tipos (npm run build) e lint (npm run lint)"]
    Step6["6. Teste manual e responsivo no navegador"]

    Step1 --> Step2
    Step1 --> Step3
    Step2 --> Step4
    Step3 --> Step4
    Step4 --> Step5
    Step5 --> Step6
```

### Passo 1: Atualização dos Dicionários de Internacionalização [CONCLUÍDO]
- Arquivos: `src/locales/types.ts`, `src/locales/pt.ts`, `src/locales/en.ts`.
- Ajustar `fatec.status` para Concluída e `toeic.level` para `CEFR B2`.
- Adicionar chaves tipadas `description` e `technologiesTitle`.
- Verificação: `npm run build`.

### Passo 2: Implementar `EducationModalContent.tsx` [CONCLUÍDO]
- Criar diretório `src/components/sections/modals/`.
- Arquivo: `src/components/sections/modals/EducationModalContent.tsx`.
- Implementar layout com header vertical, descrição e lista de `TechBadge`.

### Passo 3: Implementar `CertificateModalContent.tsx` [CONCLUÍDO]
- Arquivo: `src/components/sections/modals/CertificateModalContent.tsx`.
- Implementar header vertical com emissor, ano, score (`920/990`) e nível (`CEFR B2`), seguido do texto explicativo.

### Passo 4: Conectar os Modais em `About.tsx` [CONCLUÍDO]
- Arquivo: `src/pages/About.tsx`.
- Conectar os cliques dos cards aos modais correspondentes passando as props tipadas.

### Passo 5: Verificação Automatizada [CONCLUÍDO]
- Rodar `npm run lint` (ESLint).
- Rodar `npm run build` (typecheck + vite build).

---

## 6. Plano de Verificação

### Verificação Automatizada
```bash
npm run lint
npm run build
```

### Verificação Manual
1. Iniciar o servidor de desenvolvimento (`npm run dev`).
2. Abrir a aplicação e navegar até a seção **Sobre**.
3. **Card e Modal Fatec**:
   - Verificar se o card da Fatec agora exibe "Graduação Tecnológica Concluída".
   - Clicar no card da Fatec.
   - Verificar que o modal exibe o header vertical com:
     - Instituição ("Fatec Mogi das Cruzes")
     - Subtítulo ("Análise e Desenvolvimento de Sistemas")
     - Período ("02/2022 - 07/2026")
     - Status ("Graduação Tecnológica Concluída")
   - Verificar o texto descritivo do curso e os badges de tecnologias (`TechBadge`).
4. **Card e Modal TOEIC**:
   - Verificar se o card do TOEIC agora exibe o nível "CEFR B2".
   - Clicar no card do TOEIC.
   - Verificar que o modal exibe o header vertical com:
     - Título ("TOEIC® Listening and Reading")
     - Subtítulo ("Educational Testing Service (ETS) • 2026")
     - Badges de Score (`Score: 920/990`) e Nível (`CEFR B2`)
   - Verificar se o texto explicativo sobre o exame e o score B2 é exibido sem badges de tecnologias.
5. **Alternância de Idioma**:
   - Mudar para Inglês (`EN`) e verificar se todas as atualizações (status "Higher Education Completed", nível "CEFR B2", textos de modal) respondem perfeitamente.
6. **Responsividade & Acessibilidade**:
   - Validar layout em telas mobile e desktop.
   - Testar o fechamento via tecla `Escape` e botão de fechar (`X`).
