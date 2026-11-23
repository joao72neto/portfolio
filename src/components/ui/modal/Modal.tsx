import ModalContainer from './ModalContainer'

const Modal = ({
  children,
  isOpen,
  onClose,
}: {
  children: React.ReactNode
  isOpen: boolean
  onClose: () => void
}) => {
  if (!isOpen) return

  return <ModalContainer onClose={onClose}>{children}</ModalContainer>
}

export default Modal
