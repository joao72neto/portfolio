# Plano de Implementação: Reformulação, Componentização e Responsividade da Seção Sobre (improve-about-section)

Este plano estabelece a estratégia detalhada para preencher as lacunas da seção "Sobre" (`src/pages/About.tsx`), migrando 100% dos textos para o sistema tipado de internacionalização (`src/locales/`), aprimorando o design visual de badges, cards de formação e certificados, tornando a interface 100% responsiva para dispositivos móveis, e extraindo componentes modulares e reutilizáveis em `src/components/`.

---

## 1. Diagnóstico do Estado Atual e Objetivos

### Diagnóstico Atual (`src/pages/About.tsx`)

1. **Internacionalização (i18n) Incompleta:**
   - Apenas o título da seção consome a função `t('about.title')`.
   - Os 3 parágrafos da biografia estão preenchidos com *Lorem Ipsum* hardcoded inline.
   - O subtítulo "Certificados", dados do TOEIC ("920/990 | 2026 | CERF B2"), o subtítulo "Education" e os dados acadêmicos ("Fatec Mogi das Cruzes", "SENAI", "System Analisys and development") estão estáticos em código.
   - Os dicionários `src/locales/en.ts` e `src/locales/pt.ts` possuem apenas chaves de `title` e `paragraph1..3` (com *Lorem Ipsum* desatualizado em `paragraph2` e `paragraph3`), sem suporte a educação, certificações e habilidades.

2. **Design Visual Simplificado e Fora do Design System:**
   - `Label`: componente rudimentar com cor de borda fixa e arbitrária (`hover:border-cyan-200/20`), sem contraste otimizado para o tema claro e sem suporte semântico robusto.
   - `EducationCard`: estilização plana com apenas `bg-secondary`, sem hierarquia visual clara, sem ícones contextuais e com tags `<p>` soltas e sem estilização de tipografia.
   - Subseção de Certificados: apenas duas tags `<p>` soltas com texto cru, destoando do nível visual de cards como `ProjectCard` e `ExperienceCard`.
   - Foto/Avatar: representado por um elemento arbitrário `<div className="rounded-full bg-gray-600 p-25"></div>`, que estoura no mobile e ignora as cores do tema.

3. **Ausência de Responsividade Mobile:**
   - O container principal utiliza `flex items-start gap-6` sem classes de quebra (`flex-col`), forçando duas colunas horizontais mesmo em telas estreitas de smartphones.
   - A coluna esquerda possui `border-r border-r-border pr-6`, o que cria uma borda vertical no meio da tela no mobile ou comprime excessivamente o conteúdo.
   - O layout do avatar ao lado do texto (`flex gap-4 items-start` com `p-25`) quebra a largura útil do viewport mobile.
   - As listas de tags não possuem `flex-wrap` defensivo.

4. **Acoplamento de Componentes Locais:**
   - `EducationCard`, `EducationCardTitle`, `SectionSubtitle` e `Label` foram definidos diretamente no arquivo da página `src/pages/About.tsx`, dificultando a manutenção, testes e reaproveitamento.

---

## 2. Decisões Técnicas e Arquiteturais

### 2.1 Arquitetura de Internacionalização (`src/locales/`)

Para manter o type-safety e o cálculo dinâmico de caminhos via `Paths<Dictionary>` em `src/contexts/LanguageContext.tsx`, manteremos todas as propriedades folha estritamente como `string`.

Estrutura proposta para `AboutTexts` em `src/locales/types.ts`:
```typescript
export interface EducationItemTexts {
  institution: string
  degree: string
  period: string
  status: string
}

export interface CertificateItemTexts {
  title: string
  issuer: string
  date: string
  score: string
  level: string
}

export interface AboutTexts {
  title: string
  description: string
  paragraph1: string
  paragraph2: string
  paragraph3: string
  skillsTitle: string
  educationTitle: string
  certificatesTitle: string
  education: {
    fatec: EducationItemTexts
    senai: EducationItemTexts
  }
  certificates: {
    toeic: CertificateItemTexts
  }
}
```

Textos reais, profissionais e consistentes serão adicionados em `pt.ts` e `en.ts`, alinhando a descrição e os parágrafos ao perfil apresentado no Hero ("React, TypeScript and Java Spring Boot. I spec before I build and validate in real use").

### 2.2 Extração e Arquitetura de Componentes

Seguindo a convenção do projeto onde `src/components/ui/` abriga primitivas reutilizáveis e `src/components/sections/` abriga cards específicos das seções:

| Componente | Localização | Responsabilidade |
| :--- | :--- | :--- |
| `SectionSubtitle` | `src/components/ui/SectionSubtitle.tsx` | Subtítulo com suporte a tamanhos (`sm`, `md`, `lg`), suporte opcional a ícone e tipografia consistente. |
| `TechBadge` | `src/components/ui/TechBadge.tsx` | Evolução do `Label`. Badge interativa com ícone, animação sutil de hover (`hover:scale-105`), borda e background via tokens (`border-border/60`, `bg-secondary/70`). |
| `EducationCard` | `src/components/sections/EducationCard.tsx` | Card acadêmico construído sobre `Card variant="item"`, com ícone de graduação (`LuGraduationCap`), nome da instituição, período formatado, curso e tag de status. |
| `CertificateCard` | `src/components/sections/CertificateCard.tsx` | Card de certificações com ícone de conquista (`LuAward`), instituição emissora, pills com pontuação e nível CEFR formatados. |

### 2.3 Estratégia de Responsividade (Mobile-First)

1. **Grid Adaptativo:**
   - Utilização de `grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10` no container principal.
   - Coluna Principal (Bio, Tech Stack, Certificados): `lg:col-span-7`. No mobile, ocupa largura total e possui divisor inferior sutil (`border-b border-border/40 pb-8 lg:border-b-0 lg:border-r lg:pr-8 lg:pb-0`).
   - Coluna Lateral (Educação): `lg:col-span-5`. No mobile, empilha abaixo com espaçamento limpo.
2. **Avatar e Bio:**
   - Mobile: empilhamento vertical centralizado ou compacto (`flex-col sm:flex-row items-center sm:items-start gap-6`).
   - Dimensões responsivas com tokens: `w-28 h-28 sm:w-36 sm:h-36 md:w-40 md:h-40 shrink-0`.
   - Remoção de `text-justify` (prática prejudicial no mobile que gera espaçamentos irregulares / "rivers of white") substituindo por `text-left text-sm sm:text-base leading-relaxed text-muted-foreground`.
3. **Quebra de Linha em Badges:**
   - `flex flex-wrap gap-2.5 items-center` para garantir que tecnologias não causem overflow horizontal em telas pequenas (320px - 400px).

---

## 3. Pontos Extras Identificados para Melhoria (Sugestões Adicionais)

Ao analisar a seção e o ecossistema da aplicação, foram identificados os seguintes pontos valiosos para incluir:

1. **Correção do Acrônimo e Classificação do TOEIC:**
   - O código original continha `"CERF B2"`. O acrônimo correto internacionalmente é **CEFR** (*Common European Framework of Reference for Languages*).
   - Além disso, uma pontuação de 920/990 no TOEIC corresponde ao nível avançado (C1 ou alto B2/C1). O texto traduzido utilizará `CEFR C1` com opção de personalização.
2. **Correção de Ortografia em Inglês:**
   - O texto original continha `"System Analisys and development"`. A grafia correta em inglês é `"Systems Analysis and Development"`.
3. **Expansão da Grade de Tecnologias:**
   - O subtítulo do Hero destaca: *"React, TypeScript e Java Spring Boot"*. No entanto, o `About.tsx` exibia apenas React, Tailwind e TypeScript.
   - Propõe-se incluir badges para **Java**, **Spring Boot**, **Node.js**, **PostgreSQL** e **Docker**, consolidando a identidade Full Stack do portfólio.
4. **Padrão Orientado a Dados (Config-Driven Arrays):**
   - Assim como `Home.tsx` gerencia `experiences = [...]`, a lista de tecnologias e certificações pode ser declarada em estruturas tipadas simples, iteradas com `.map()`, facilitando adições e manutenções futuras.
5. **Harmonia com Tema Claro e Escuro:**
   - Substituição de classes fixas como `bg-gray-600` e `hover:border-cyan-200/20` por tokens do tema (`var(--secondary)`, `var(--border)`, `var(--primary)`), garantindo legibilidade e estética impecável tanto em Dark quanto em Light mode.
6. **Acessibilidade e Semântica:**
   - Inclusão de atributos `aria-label` para listas de tecnologias e tags semânticas (`article`, `dl`/`ul`).

---

## 4. Plano Detalhado de Implementação por Etapas

### [x] Etapa 1: Atualização dos Dicionários de Tradução (`src/locales/`)

**Arquivos:**
- `src/locales/types.ts`
- `src/locales/pt.ts`
- `src/locales/en.ts`

**Ações:**
1. [x] Em `src/locales/types.ts`, definir `EducationItemTexts`, `CertificateItemTexts` e estender `AboutTexts`.
2. [x] Em `src/locales/pt.ts`, adicionar os conteúdos correspondentes em português com parágrafos profissionais de apresentação.
3. [x] Em `src/locales/en.ts`, adicionar os conteúdos em inglês equivalentes com rigor gramatical.

**Verificação:**
- [x] Executar `npm run build` para garantir que o compilador TypeScript valida a tipagem dos dicionários e que `TranslationKey` reconhece os novos caminhos (ex.: `about.education.fatec.degree`).

---

### [x] Etapa 2: Criação dos Componentes de UI Reutilizáveis

#### [x] 2.1 Subtítulo de Seção (`src/components/ui/SectionSubtitle.tsx`)
**Arquivo novo:** `src/components/ui/SectionSubtitle.tsx`
- [x] Implementar componente para subtítulos com suporte a tamanhos (`sm`, `md`, `lg`) e ícone opcional.
- [x] Utilizar `clsx` com agrupamento de layout, tipografia e espaçamento.

```typescript
import { clsx } from 'clsx'

export interface SectionSubtitleProps {
  children: React.ReactNode
  size?: 'sm' | 'md' | 'lg'
  icon?: React.ReactNode
  className?: string
}

export function SectionSubtitle({
  children,
  size = 'lg',
  icon,
  className,
}: SectionSubtitleProps) {
  const sizeClasses = {
    sm: 'text-base sm:text-lg',
    md: 'text-lg sm:text-xl',
    lg: 'text-xl sm:text-2xl',
  }

  return (
    <h3
      className={clsx(
        'flex items-center gap-2',
        'font-bold tracking-tight text-foreground',
        sizeClasses[size],
        className,
      )}
    >
      {icon && <span className="text-primary">{icon}</span>}
      <span>{children}</span>
    </h3>
  )
}

export default SectionSubtitle
```

#### [x] 2.2 TechBadge (`src/components/ui/TechBadge.tsx`)
**Arquivo novo:** `src/components/ui/TechBadge.tsx`
- [x] Substitui o antigo componente `Label`.
- [x] Estilizado com tokens de tema, transição suave, suporte a ícone e animação de escala e sombra.

```typescript
import { clsx } from 'clsx'

export interface TechBadgeProps {
  children: React.ReactNode
  icon?: React.ReactNode
  className?: string
}

export function TechBadge({ children, icon, className }: TechBadgeProps) {
  return (
    <div
      className={clsx(
        'inline-flex items-center gap-2',
        'px-3.5 py-1.5 rounded-xl',
        'border border-border/60 bg-secondary/70 backdrop-blur-xs',
        'text-xs sm:text-sm font-medium text-foreground/90',
        'transition-all duration-200 select-none',
        'hover:border-primary/40 hover:bg-secondary hover:scale-105 hover:shadow-xs',
        className,
      )}
    >
      {icon && <span className="text-base shrink-0">{icon}</span>}
      <span>{children}</span>
    </div>
  )
}

export default TechBadge
```

---

### [x] Etapa 3: Criação dos Componentes de Seção de Domínio

#### [x] 3.1 EducationCard (`src/components/sections/EducationCard.tsx`)
**Arquivo novo:** `src/components/sections/EducationCard.tsx`
- [x] Baseado em `Card` (`variant="item"`).
- [x] Inclui ícone temático (`LuGraduationCap`), título da instituição, período, curso e badge de status de conclusão.

```typescript
import { clsx } from 'clsx'
import { Card } from '#/components/ui/Card'
import { LuGraduationCap } from 'react-icons/lu'

export interface EducationCardProps {
  institution: string
  degree: string
  period: string
  status?: string
  className?: string
}

export function EducationCard({
  institution,
  degree,
  period,
  status,
  className,
}: EducationCardProps) {
  return (
    <Card
      variant="item"
      className={clsx(
        'transition-all duration-200',
        'hover:border-border hover:shadow-md hover:-translate-y-0.5',
        className,
      )}
    >
      <div className="flex items-start gap-3.5">
        <div
          className={clsx(
            'flex h-10 w-10 shrink-0 items-center justify-center',
            'rounded-xl bg-primary/10 text-primary',
          )}
        >
          <LuGraduationCap className="h-5 w-5" />
        </div>

        <div className="flex-1 min-w-0">
          <div
            className={clsx(
              'mb-1 flex flex-col sm:flex-row',
              'sm:items-center sm:justify-between gap-1',
            )}
          >
            <h4 className="text-base sm:text-lg font-bold text-foreground truncate">
              {institution}
            </h4>
            <span className="text-xs font-mono text-muted-foreground whitespace-nowrap">
              {period}
            </span>
          </div>

          <p className="text-sm font-medium text-primary">
            {degree}
          </p>

          {status && (
            <span
              className={clsx(
                'mt-2.5 inline-block',
                'px-2 py-0.5 rounded-md',
                'text-[11px] font-medium text-muted-foreground',
                'bg-muted/50 border border-border/40',
              )}
            >
              {status}
            </span>
          )}
        </div>
      </div>
    </Card>
  )
}

export default EducationCard
```

#### [x] 3.2 CertificateCard (`src/components/sections/CertificateCard.tsx`)
**Arquivo novo:** `src/components/sections/CertificateCard.tsx`
- [x] Baseado em `Card` (`variant="item"`).
- [x] Inclui ícone temático (`LuAward`), título da certificação, entidade emissora, ano e badges para pontuação e nível de proficiência.

```typescript
import { clsx } from 'clsx'
import { Card } from '#/components/ui/Card'
import { LuAward } from 'react-icons/lu'

export interface CertificateCardProps {
  title: string
  issuer: string
  date: string
  score?: string
  level?: string
  className?: string
}

export function CertificateCard({
  title,
  issuer,
  date,
  score,
  level,
  className,
}: CertificateCardProps) {
  return (
    <Card
      variant="item"
      className={clsx(
        'transition-all duration-200',
        'hover:border-border hover:shadow-md hover:-translate-y-0.5',
        className,
      )}
    >
      <div className="flex items-start gap-3.5">
        <div
          className={clsx(
            'flex h-10 w-10 shrink-0 items-center justify-center',
            'rounded-xl bg-primary/10 text-primary',
          )}
        >
          <LuAward className="h-5 w-5" />
        </div>

        <div className="flex-1 min-w-0">
          <div
            className={clsx(
              'mb-1 flex flex-col sm:flex-row',
              'sm:items-center sm:justify-between gap-1',
            )}
          >
            <h4 className="text-base sm:text-lg font-bold text-foreground">
              {title}
            </h4>
            <span className="text-xs font-mono text-muted-foreground whitespace-nowrap">
              {date}
            </span>
          </div>

          <p className="text-xs sm:text-sm text-muted-foreground">
            {issuer}
          </p>

          {(score || level) && (
            <div className="mt-2.5 flex flex-wrap items-center gap-2">
              {score && (
                <span
                  className={clsx(
                    'px-2 py-0.5 rounded-md',
                    'text-xs font-mono font-medium',
                    'bg-primary/10 text-primary border border-primary/20',
                  )}
                >
                  Score: {score}
                </span>
              )}
              {level && (
                <span
                  className={clsx(
                    'px-2 py-0.5 rounded-md',
                    'text-xs font-semibold',
                    'bg-muted/60 text-muted-foreground border border-border/50',
                  )}
                >
                  {level}
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </Card>
  )
}

export default CertificateCard
```

---

### [x] Etapa 4: Refatoração Completa e Responsiva da Página `src/pages/About.tsx`

**Arquivo:** `src/pages/About.tsx`

**Ações:**
1. [x] Importar os componentes extraídos: `SectionSubtitle`, `TechBadge`, `EducationCard`, `CertificateCard`.
2. [x] Remover as definições locais duplicadas (`EducationCard`, `EducationCardTitle`, `Label`, `SectionSubtitle`).
3. [x] Reestruturar o layout para grid responsivo (`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10`).
4. [x] Reestruturar a apresentação do avatar com fallback estilizado e responsivo.
5. [x] Conectar todos os textos às chaves do `useLanguage().t()`.
6. [x] Configurar a lista de tecnologias com ícones dedicados (React, TypeScript, Tailwind, Java, Spring Boot).

---

## 5. Plano de Verificação

### Testes Automatizados e Build
1. **Linting:**
   ```bash
   npm run lint
   ```
   *Garante conformidade com regras de TypeScript, ESLint e ausência de `any` ou variáveis não utilizadas.*

2. **Compilação e Type-Checking:**
   ```bash
   npm run build
   ```
   *Garante integridade estática das rotas, tipos de i18n (`Paths<Dictionary>`) e assets do Vite/Nitro.*

### Verificação Manual
1. **Alternância de Idiomas:**
   - Trocar entre PT e EN no cabeçalho e verificar se 100% dos textos da seção About se atualizam instantaneamente (título, parágrafos, subtítulos, nomes de cursos, status e certificações).
2. **Alternância de Tema:**
   - Alternar entre temas Claro, Escuro e Sistema, garantindo legibilidade e harmonia das bordas, sombras e badges.
3. **Responsividade em Diferentes Resoluções:**
   - **Mobile pequeno (360px - 400px):** verificar ausência de rolagem horizontal indesejada, quebra correta das TechBadges e empilhamento vertical suave.
   - **Tablet (768px):** transição fluida entre o avatar e parágrafos de texto.
   - **Desktop (1024px+):** distribuição equilibrada em duas colunas (7/12 e 5/12) com linha divisória vertical elegante.
