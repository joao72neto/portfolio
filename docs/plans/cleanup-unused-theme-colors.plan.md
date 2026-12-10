# Plano de Implementação: Remoção de Cores Não Utilizadas do Tema (cleanup-unused-theme-colors)

Este plano detalha a limpeza das variáveis CSS e tokens de cor não utilizados em [styles.css](file:///home/joao72neto/coding/portfolio/src/styles.css), removendo definições herdadas do template padrão (como tokens de `sidebar`, `chart-*`, `destructive` e `input`) para facilitar a leitura e manutenção do tema claro e escuro.

---

## 1. Diagnóstico de Uso dos Tokens (`src/`)

Após varredura completa em `src/` (arquivos `.ts`, `.tsx` e `.css`), os tokens definidos em `:root`, `.dark` e `@theme inline` se dividem em:

### Tokens em uso (manter)
- **Superfícies e texto base:** `--background`, `--foreground`, `--card`, `--card-foreground`, `--popover`, `--popover-foreground`
- **Hierarquia e interação:** `--primary`, `--primary-foreground`, `--secondary`, `--muted`, `--muted-foreground`, `--accent`, `--accent-foreground`
- **Contornos e foco:** `--border`, `--ring`
- **Raio de borda (não-cor, manter):** `--radius`, `--radius-sm`, `--radius-md`, `--radius-lg`, `--radius-xl`

### Tokens sem uso em `src/` (remover)
1. **Sidebar (8 tokens):** `--sidebar`, `--sidebar-foreground`, `--sidebar-primary`, `--sidebar-primary-foreground`, `--sidebar-accent`, `--sidebar-accent-foreground`, `--sidebar-border`, `--sidebar-ring` (e respectivos `--color-sidebar*`).
2. **Gráficos (5 tokens):** `--chart-1` a `--chart-5` (e respectivos `--color-chart-*`).
3. **Formulários e estados destrutivos (3 tokens):** `--destructive`, `--destructive-foreground`, `--input` (e respectivos `--color-*`).
4. **Par não utilizado (1 token):** `--secondary-foreground` (e `--color-secondary-foreground`) — apenas `bg-secondary` / `from-secondary` / `to-secondary` são usados em `TechBadge.tsx` e `About.tsx`.

---

## 2. Abordagem Técnica e Decisões

1. **Remoção simétrica nas três seções de `src/styles.css`:**
   - Remover as variáveis não utilizadas simultaneamente de `:root`, `.dark` e `@theme inline` para evitar referências quebradas (`var(--...)` apontando para variável inexistente) ou variáveis órfãs.
2. **Preservação integral de `@layer base` e tokens de raio:**
   - Manter `@layer base` (`border-border`, `outline-ring/50`, `bg-background`, `text-foreground`) e `--radius*` intactos.
3. **Sem impacto visual:**
   - Como nenhum arquivo em `src/` referencia os tokens removidos, a renderização nos modos claro e escuro permanece 100% idêntica.

---

## 3. Passos de Execução

### Passo 1: Limpar blocos `:root`, `.dark` e `@theme inline` em `src/styles.css`
- **Arquivo:** `src/styles.css`
- **Ações:**
  - Remover `--secondary-foreground`, `--destructive`, `--destructive-foreground`, `--input`, `--chart-1`..`--chart-5` e `--sidebar*` de `:root`.
  - Remover os mesmos tokens de `.dark`.
  - Remover os respectivos mapeamentos `--color-*` de `@theme inline`.
- **Verificação:** inspecionar `src/styles.css` garantindo simetria entre `:root`, `.dark` e `@theme inline`.

### Passo 2: Validação Automatizada
- **Comandos:**
  - `npm run lint`
  - `npx tsc --noEmit`
  - `npm run build`
- **Verificação:** confirmar build completo (client e SSR) sem avisos ou erros de CSS/Tailwind.

---

## 4. Casos de Borda e Riscos

1. **Uso futuro de componentes de formulário ou gráficos:** caso no futuro sejam adicionados inputs estilizados com `border-input` ou alertas com `destructive`, os tokens podem ser reintroduzidos sob demanda no `:root`, `.dark` e `@theme inline`.
2. **Remoção assimétrica:** deixar um `--color-*` no `@theme inline` sem a variável correspondente em `:root`/`.dark` geraria uma cor inválida caso fosse usada; remover nos três blocos elimina esse risco.
