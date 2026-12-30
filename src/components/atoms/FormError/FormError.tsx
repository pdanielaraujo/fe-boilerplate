import type { ReactNode } from 'react'

export type FormErrorProps = {
  id?: string
  children?: ReactNode
}

export function FormError({ id, children }: FormErrorProps) {
  return (
    <p id={id} role="alert">
      {children}
    </p>
  )
}
