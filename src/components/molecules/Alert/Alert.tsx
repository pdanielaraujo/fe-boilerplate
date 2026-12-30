import type { ReactNode } from 'react'

const labels = {
  error: 'Error',
  warning: 'Warning',
  success: 'Success',
  info: 'Info',
}

export type AlertProps = {
  variant: keyof typeof labels
  children: ReactNode
}

export function Alert({ variant, children }: AlertProps) {
  return (
    <div
      role={variant === 'error' ? 'alert' : 'status'}
      data-variant={variant}
      style={{ overflowWrap: 'anywhere' }}
    >
      <strong>{labels[variant]}:</strong> {children}
    </div>
  )
}
