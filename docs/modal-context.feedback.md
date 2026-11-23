# Feedback de Revisão de Código: Contexto Global de Modal & Integração

Este documento reúne a análise técnica das alterações realizadas para a implementação do contexto global de modais (`ModalContext`), componentes visuais (`Modal`, `ModalContainer`, `Card`, `EducationCard`, `CertificateCard`) e sua utilização na página `About.tsx`.

---

## 1. Visão Geral e Pontos Fortes

- **Excelente iniciativa arquitetural**: Centralizar o controle de modais via React Context evita duplicação de estado local (`isOpen`, handlers de fechar) em cada componente da aplicação.
- **Integração no Root**: A decisão de registrar o Provider na raiz da aplicação (`__root.tsx`) garante que qualquer rota/página futura possa disparar modais sem configurações adicionais.
- **Separação de responsabilidades**: Criação de componentes dedicados para a camada visual (`Modal`, `ModalContainer`) mantendo a semântica do projeto.

---

## 2. Pontos Críticos e Bugs Potenciais

### 2.1 Ordem do `ModalProvider` em relação a outros Providers (`__root.tsx`)
**Problema:**
No arquivo `src/routes/__root.tsx`, o `ModalProvider` foi colocado envolvendo os demais providers:
```tsx
<ModalProvider>
  <ThemeProvider>
    <LanguageProvider>
      <ActiveSectionProvider>
...
```
No `ModalProvider`, o componente `<Modal>` é renderizado lado a lado com `{children}`:
```tsx
return (
  <ModalContext.Provider value={{ setModalBody, openModal }}>
    {children}
    <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
      {modalBody}
    </Modal>
  </ModalContext.Provider>
)
```
Como `{children}` contém o `ThemeProvider` e o `LanguageProvider`, o `<Modal>` fica **fora** desses contextos na árvore de componentes. Se o modal ou qualquer conteúdo renderizado nele tentar usar `useLanguage()` ou `useTheme()`, o React lançará um erro (`must be used within a Provider`). Além disso, estilos herdados do tema ou traduções dinâmicas falharão.

**Solução:**
Mover `<ModalProvider>` para **dentro** de `ThemeProvider` e `LanguageProvider`:
```tsx
<ThemeProvider>
  <LanguageProvider>
    <ActiveSectionProvider>
      <ModalProvider>
        ...
      </ModalProvider>
    </ActiveSectionProvider>
  </LanguageProvider>
</ThemeProvider>
```

---

### 2.2 Quebra do Dark Mode (Cores Fixas / Hardcoded)
**Problema:**
O projeto possui suporte a tema claro/escuro via Tailwind e variáveis CSS (`bg-card`, `bg-background`, `text-card-foreground`, etc.). No entanto:
- Em `ModalContainer.tsx`: foi usado `bg-white` fixo.
- Em `About.tsx`: no conteúdo do modal foi usado `text-black` fixo.

Isso faz com que o modal fique com visual inconsistente com o restante da aplicação no tema escuro.

**Solução:**
Utilizar os tokens de design do projeto:
```tsx
// ModalContainer
'bg-card text-card-foreground border border-border shadow-2xl'
```

---

### 2.3 Responsividade Móvel Quebrada (Dimensões Fixas)
**Problema:**
Em `ModalContainer.tsx`:
```tsx
'w-120 h-80 bg-white rounded-2xl'
```
- `w-120` equivale a `30rem` (480px). Em dispositivos móveis (telas de 320px a 420px de largura), o modal **estoura horizontalmente** para fora da viewport.
- `h-80` (320px) fixa a altura. Se o conteúdo for longo (ex: detalhes de um certificado ou formação), haverá corte de conteúdo sem rolagem; se for curto, haverá espaço em branco excessivo.

**Solução:**
Tornar o container fluido, com limite de largura e margens seguras para mobile:
```tsx
'w-[calc(100%-2rem)] max-w-lg max-h-[85vh] overflow-y-auto'
```

---

### 2.4 Ergonomia da API e Falta de Atomicidade (`ModalContext.tsx`)
**Problema:**
Atualmente, para abrir um modal em `About.tsx`, é necessário fazer duas chamadas imperativas sequenciais:
```tsx
setModalBody(<MeuConteudo />)
openModal()
```
Pontos de atenção:
1. **Não atômico**: Se alguém chamar apenas `openModal()` por engano, abrirá o conteúdo do modal anterior ou vazio.
2. **Falta de `closeModal`**: A interface `ModalContextValue` não expõe `closeModal()`. O componente que está dentro do modal não tem como se auto-fechar (ex: botão de salvar, cancelar ou confirmação).
3. **Tipagem restritiva**: `setModalBody: (modalBody: React.ReactElement) => void` aceita apenas elementos JSX, rejeitando strings simples, números ou fragmentos (`React.ReactNode` é mais flexível e idiomático).
4. **Mensagem de erro inconsistente**: O hook faz `throw Error('useModalContext must be used within a ModalProvider')`, mas o hook se chama `useModal`.

**Solução recomendada para a API:**
```tsx
export interface ModalOptions {
  title?: string
  // configurações adicionais futuras (ex: tamanho, onClose callback)
}

export interface ModalContextValue {
  openModal: (content: React.ReactNode, options?: ModalOptions) => void
  closeModal: () => void
  isOpen: boolean
}
```
Assim, abrir um modal torna-se uma operação única e limpa:
```tsx
openModal(<MeuConteudo />)
```

---

## 3. Acessibilidade (A11y) e Experiência do Usuário (UX)

1. **Fechar com tecla `Escape` (ESC)**:
   - Atualmente o usuário só consegue fechar clicando no backdrop. É padrão de usabilidade permitir fechar pressionando a tecla `Escape`.
2. **Botão de Fechar Visível**:
   - Em dispositivos móveis ou para usuários com navegação por toque, é crucial ter um botão de fechar (`X`) no canto superior direito do modal.
3. **Bloqueio de Rolagem do Body (`Scroll Lock`)**:
   - Quando o modal está aberto, o usuário ainda consegue rolar a página de fundo. Adicionar um efeito que insere `overflow: hidden` no `document.body` enquanto `isOpen === true` evita esse comportamento indesejado.
4. **Atributos ARIA e Semântica**:
   - O container deve conter `role="dialog"` e `aria-modal="true"`.
   - O backdrop é apenas visual/descarte; se for clicável, deve evitar advertências de elementos estáticos com evento de clique.
5. **Acessibilidade nos Cards Clicáveis (`Card.tsx`, `EducationCard.tsx`, `CertificateCard.tsx`)**:
   - O `onClick` foi adicionado na `div` do `Card`. Porém, não há `cursor-pointer` (o cursor não muda para a "mãozinha" indicando interatividade).
   - Usuários que navegam por teclado não conseguem focar nem ativar o card com `Enter` ou `Space`. Deve-se adicionar `tabIndex={0}`, `role="button"` e listener de tecla ou `cursor-pointer`.

---

## 4. Práticas de Código e Padrões do Projeto

1. **Uso de React Portals (`createPortal`)**:
   - Renderizar o modal diretamente na árvore DOM pode sofrer interferências de `z-index`, `overflow: hidden` ou propriedades CSS de `transform` de elementos pais. O ideal é renderizar o modal em `createPortal(modalElement, document.body)`.
2. **Retorno do componente `Modal.tsx`**:
   - A linha `if (!isOpen) return` retorna `undefined`. Em React/TypeScript, a convenção padrão é `return null`.
3. **Divisão de arquivos (`Modal.tsx` vs `ModalContainer.tsx`)**:
   - Atualmente `Modal.tsx` apenas faz o if e delega para `ModalContainer.tsx`. Eles poderiam estar no mesmo arquivo ou ter uma estrutura de componentes compostos (`Modal.Header`, `Modal.Body`, `Modal.Close`).
4. **Estilo de Funções**:
   - O `AGENTS.md` adota funções nomeadas (`export function Modal(...)`) e uso do `clsx` organizado por blocos lógicos.

---

## 5. Proposta de Código Refatorado

### 5.1 `src/contexts/ModalContext.tsx`
```tsx
import { createContext, useContext, useState, useCallback, useMemo } from 'react'
import type { ReactNode } from 'react'
import { Modal } from '#/components/ui/modal/Modal'

export interface ModalContextValue {
  openModal: (content: ReactNode) => void
  closeModal: () => void
  isOpen: boolean
}

const ModalContext = createContext<ModalContextValue | undefined>(undefined)

export function ModalProvider({ children }: { children: ReactNode }) {
  const [modalContent, setModalContent] = useState<ReactNode | null>(null)
  const [isOpen, setIsOpen] = useState(false)

  const openModal = useCallback((content: ReactNode) => {
    setModalContent(content)
    setIsOpen(true)
  }, [])

  const closeModal = useCallback(() => {
    setIsOpen(false)
  }, [])

  const value = useMemo(
    () => ({ openModal, closeModal, isOpen }),
    [openModal, closeModal, isOpen],
  )

  return (
    <ModalContext.Provider value={value}>
      {children}
      <Modal isOpen={isOpen} onClose={closeModal}>
        {modalContent}
      </Modal>
    </ModalContext.Provider>
  )
}

export function useModal() {
  const context = useContext(ModalContext)
  if (!context) {
    throw new Error('useModal must be used within a ModalProvider')
  }
  return context
}
```

### 5.2 `src/components/ui/modal/Modal.tsx` (com Portal, A11y, Tema e Mobile-ready)
```tsx
import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { clsx } from 'clsx'
import { LuX } from 'react-icons/lu'

export interface ModalProps {
  children: React.ReactNode
  isOpen: boolean
  onClose: () => void
  className?: string
}

export function Modal({ children, isOpen, onClose, className }: ModalProps) {
  // Fecha ao pressionar ESC e bloqueia o scroll do body
  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }

    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = originalOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  if (!isOpen || typeof document === 'undefined') {
    return null
  }

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className={clsx(
          'fixed inset-0 bg-background/80 backdrop-blur-sm',
          'transition-opacity animate-in fade-in duration-200',
        )}
      />

      {/* Conteúdo do Modal */}
      <div
        className={clsx(
          'relative z-10 w-full max-w-lg',
          'rounded-2xl border border-border/80 bg-card p-6 shadow-xl',
          'text-card-foreground',
          'max-h-[85vh] overflow-y-auto',
          'transition-all duration-200',
          className,
        )}
      >
        <button
          onClick={onClose}
          type="button"
          aria-label="Close modal"
          className={clsx(
            'absolute top-4 right-4 p-1.5 rounded-lg',
            'text-muted-foreground hover:text-foreground',
            'hover:bg-muted/80 transition-colors',
          )}
        >
          <LuX className="h-5 w-5" />
        </button>

        {children}
      </div>
    </div>,
    document.body,
  )
}

export default Modal
```

### 5.3 `src/components/ui/Card.tsx` (Adicionando cursor e suporte a teclado)
```tsx
export function Card({
  children,
  className,
  variant = 'section',
  interactive = false,
  onClick,
}: CardProps) {
  const isClickable = Boolean(onClick)

  return (
    <div
      onClick={onClick}
      role={isClickable ? 'button' : undefined}
      tabIndex={isClickable ? 0 : undefined}
      onKeyDown={
        isClickable
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                onClick?.()
              }
            }
          : undefined
      }
      className={clsx(
        variant === 'section' && [
          'rounded-2xl border border-border/50 bg-card/90 backdrop-blur-md',
          'p-6 sm:p-8 md:p-12',
          'shadow-sm transition-colors',
        ],
        variant === 'item' && [
          'p-6 rounded-xl',
          'border border-border/60 bg-background/50',
          interactive && 'transition-all hover:border-border hover:shadow-md',
        ],
        isClickable && 'cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary',
        className,
      )}
    >
      {children}
    </div>
  )
}
```

### 5.4 Consumo Limpo em `About.tsx`
```tsx
const { openModal } = useModal()

const handleOpenDetails = (title: string) => {
  openModal(
    <div className="flex flex-col items-center justify-center py-6 text-center">
      <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground">Detalhes adicionais em breve...</p>
    </div>
  )
}

// No JSX:
<EducationCard
  onClick={() => handleOpenDetails(t('about.education.fatec.institution'))}
  institution={t('about.education.fatec.institution')}
  ...
/>
```

---

## 6. Próximos Passos Sugeridos

1. Reposicionar `<ModalProvider>` em `src/routes/__root.tsx` dentro de `LanguageProvider` e `ThemeProvider`.
2. Refatorar a interface do `ModalContext` para unificar em `openModal(content)` e expor `closeModal()`.
3. Ajustar o `Modal` para usar `createPortal`, suporte ao tema dark (`bg-card`), responsividade para telas menores e tecla `Escape`.
4. Adicionar semântica de botão e `cursor-pointer` nos cards clicáveis.
