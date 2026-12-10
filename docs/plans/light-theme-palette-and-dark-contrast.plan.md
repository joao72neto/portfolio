# Plano de Implementação: Nova Paleta do Tema Claro e Contraste do Tema Escuro (light-theme-palette-and-dark-contrast)

Este plano detalha a atualização das variáveis de cor do tema claro (`:root`) em [styles.css](file:///home/joao72neto/coding/portfolio/src/styles.css) para a nova paleta azulada com hierarquia de superfícies, o ajuste de contraste do `--muted-foreground` no tema escuro (`.dark`), e o refinamento de [Card.tsx](file:///home/joao72neto/coding/portfolio/src/components/ui/Card.tsx) (`variant="item"`) para destacar cards internos sobre o fundo branco.

---

## 1. Diagnóstico do Problema Atual

1. **Tema claro sem hierarquia visual:**
   - `--background` (`oklch(1 0 0)`) e `--card` (`oklch(1 0 0)`) possuem exatamente o mesmo branco puro, fazendo os cards de seção se misturarem ao fundo da página.
   - `--primary` é quase preto (`oklch(0.21 ...)`), deixando o tema claro monocromático e sem cor de destaque real.
   - Em `Card.tsx` (`variant="item"`), o gradiente `from-white/50 to-white/15` sobre um `bg-card` branco não gera separação visual para cards de experiência, educação, certificado e projeto.
2. **Contraste de texto secundário no tema escuro:**
   - `--muted-foreground` em `.dark` (`oklch(0.705 0.015 286.067)`) perde legibilidade em blocos longos de texto ou superfícies translúcidas.

---

## 2. Mapeamento da Nova Paleta e Decisões Técnicas

A paleta solicitada será mapeada diretamente nas variáveis semânticas existentes de Tailwind/shadcn em `src/styles.css`, preservando todas as classes utilitárias já usadas nos componentes:

| Token Solicitado | HEX | Variável CSS (`:root`) | Papel na Aplicação |
|---|---|---|---|
| `background` | `#F5F7FA` | `--background` | Fundo geral da página e header translúcido (`bg-background/80`) |
| `surface` | `#FFFFFF` | `--card`, `--popover` | Cards de seção (`bg-card`), modais e tooltips |
| `surface-secondary` | `#EDF1F7` | `--secondary`, `--muted` | Badges, pills de status, botões sutis e base dos item cards |
| `border` | `#E1E6EF` | `--border` | Bordas e divisores |
| `text-primary` | `#172033` | `--foreground`, `--card-foreground`, `--popover-foreground`, `--accent-foreground` | Títulos, textos principais e texto sobre `accent` |
| `text-secondary` | `#64748B` | `--muted-foreground` | Descrições, períodos e textos secundários |
| `accent` | `#4568D4` | `--primary`, `--ring` | Destaques (`text-primary`, `bg-primary/10`), CTAs (`bg-primary`) e anel de foco |
| *(contraste sobre accent)* | `#FFFFFF` | `--primary-foreground` | Texto sobre botões `bg-primary` e seleção |
| `accent-background` | `#E9EEFF` | `--accent` | Fundo de hover em botões e estado ativo da navegação |

No tema escuro (`.dark`):
- Todas as cores permanecem inalteradas, ajustando apenas `--muted-foreground` para `oklch(0.82 0.01 260)` (maior contraste e legibilidade sobre fundos escuros).

---

## 3. Passos de Execução

### Passo 1: Atualizar `:root` e `.dark` em `src/styles.css`
- **Arquivo:** `src/styles.css`
- **Ações:**
  - Substituir os valores de `:root` pelos tokens da nova paleta (`#F5F7FA`, `#FFFFFF`, `#EDF1F7`, `#E1E6EF`, `#172033`, `#64748B`, `#4568D4`, `#E9EEFF`).
  - Em `.dark`, atualizar apenas `--muted-foreground` para `oklch(0.82 0.01 260)`.
- **Verificação:** conferir que `@theme inline` e `@layer base` continuam íntegros e sem variáveis quebradas.

### Passo 2: Ajustar `variant="item"` em `src/components/ui/Card.tsx`
- **Arquivo:** `src/components/ui/Card.tsx`
- **Ações:**
  - No tema claro (sem prefixo `dark:`), substituir `from-white/50 to-white/15` por `from-secondary/80 to-secondary/40` e `border-border/50` por `border-border/80`, criando separação visual nítida entre cards internos (`#EDF1F7`) e o card de seção (`#FFFFFF`).
  - No estado `hover` interativo (tema claro), substituir `hover:from-white/70 hover:to-white/30` por `hover:from-accent/55 hover:to-secondary/70` combinando com `hover:border-primary/40`.
  - Preservar integralmente todas as classes `dark:*` existentes.
- **Verificação:** inspecionar `Card.tsx` garantindo composição com `clsx` conforme `AGENTS.md`.

### Passo 3: Validação Automatizada e Visual
- **Comandos:**
  - `npm run lint`
  - `npx tsc --noEmit`
  - `npm run build`
- **Verificação Manual (`npm run dev`):**
  - **Modo claro:** validar contraste entre fundo `#F5F7FA`, cards de seção `#FFFFFF`, cards internos `#EDF1F7`, bordas `#E1E6EF`, textos `#172033`/`#64748B` e destaques em `#4568D4`/`#E9EEFF` (Home, About, Projects, Experiences, Header, Modais e páginas de detalhes).
  - **Modo escuro:** validar legibilidade do `--muted-foreground` ajustado em descrições e cards, confirmando que o restante do tema escuro permanece igual.

---

## 4. Casos de Borda e Riscos

1. **Contraste de `text-primary` (`#4568D4`) sobre `bg-primary/10` e `bg-card` (`#FFFFFF`):** `#4568D4` sobre `#FFFFFF` tem contraste ~5.0:1 (atende WCAG AA para texto normal e grande).
2. **Contraste de `text-muted-foreground` (`#64748B`) sobre `#F5F7FA` e `#FFFFFF`:** `#64748B` sobre `#FFFFFF` (~4.75:1) e sobre `#F5F7FA` (~4.45:1 para textos normais/grandes) oferece leitura confortável mantendo hierarquia visual.
3. **Efeitos de `Background` (`LightTunnel` / `Particles`) no tema claro:** o fundo `#F5F7FA` mantém o contraste suave com as partículas/túnel em `lightMode` sem ofuscar os cards brancos.
