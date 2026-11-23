import { createContext, useContext, useState } from 'react'
import Modal from '#/components/ui/modal/Modal'

export interface ModalContextValue {
  setModalBody: (modalBody: React.ReactElement) => void
  openModal: () => void
}

const ModalContext = createContext<ModalContextValue | undefined>(undefined)

export function ModalProvider({ children }: { children: React.ReactNode }) {
  const [modalBody, setModalBody] = useState<React.ReactElement | null>(null)
  const [isOpen, setIsOpen] = useState(false)

  const openModal = () => {
    setIsOpen(true)
  }

  return (
    <ModalContext.Provider value={{ setModalBody, openModal }}>
      {children}
      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
        {modalBody}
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
