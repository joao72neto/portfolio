import clsx from 'clsx'

const ModalContainer = ({
  children,
  onClose,
}: {
  children: React.ReactNode
  onClose: () => void
}) => {
  return (
    <>
      <div
        onClick={(e) => {
          e.stopPropagation()
          onClose()
        }}
        className={clsx(
          'flex items-center justify-center fixed z-60 top-0 right-0 w-full h-full',
          'bg-background/20 backdrop-blur-md',
        )}
      />
      <div
        className={clsx(
          'fixed top-1/2 z-60 left-1/2 -translate-x-1/2 -translate-y-1/2',
          'w-120 h-80 bg-white rounded-2xl',
        )}
      >
        {children}
      </div>
    </>
  )
}

export default ModalContainer
