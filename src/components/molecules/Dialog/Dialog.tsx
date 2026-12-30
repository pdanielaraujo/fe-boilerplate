import { useId, useLayoutEffect, useRef } from 'react'
import type { ReactNode } from 'react'

import { Button } from '../../atoms'
import './Dialog.css'

export type DialogProps = {
  open: boolean
  title: string
  children: ReactNode
  onClose: () => void
  closeLabel?: string
  className?: string
}

export function Dialog({ open, title, children, onClose, className = '', closeLabel = 'Close' }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  useLayoutEffect(() => {
    const dialog = ref.current
    if (!open || !dialog) return

    dialog.showModal()
    return () => dialog.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      className={`dialog ${className}`.trim()}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClose={(event) => {
        if (open && !event.currentTarget.open) onClose()
      }}
    >
      <h2 id={titleId}>{title}</h2>
      <Button onClick={onClose}>{closeLabel}</Button>
      {children}
    </dialog>
  )
}
