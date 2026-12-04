import { LuX } from 'react-icons/lu'
import { clsx } from 'clsx'
import ModalContainer from './ModalContainer'

const Modal = ({
  children,
  isOpen,
  onClose,
  className,
}: {
  children: React.ReactNode
  isOpen: boolean
  onClose: () => void
  className?: string
}) => {
  return (
    <ModalContainer isOpen={isOpen} onClose={onClose} className="p-4 sm:p-6">
      {({ isClosing }) => (
        <div
          className={clsx(
            'relative z-10 w-full max-w-lg',
            'rounded-2xl border border-border/80 bg-card p-6 shadow-xl',
            'text-card-foreground',
            'max-h-[85vh] overflow-y-auto',
            'motion-reduce:animate-none',
            !isClosing && 'animate-in fade-in zoom-in-95 duration-200 ease-out',
            isClosing &&
              'animate-out fade-out zoom-out-95 duration-200 ease-in fill-mode-forwards',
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
      )}
    </ModalContainer>
  )
}

export default Modal
