import {
  createContext,
  useContext,
  useState,
  useMemo,
  useCallback,
} from 'react'

import type { ReactNode } from 'react'

import Modal from '#/components/ui/modals/Modal'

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
    throw Error('useModalContext must be used within a ModalProvider')
  }
  return context
}
