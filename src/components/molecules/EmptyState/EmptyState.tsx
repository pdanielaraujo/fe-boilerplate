import type { ReactNode } from 'react'
import { useId } from 'react'

export type EmptyStateProps = {
  title: string
  children?: ReactNode
}

export function EmptyState({ title, children }: EmptyStateProps) {
  const titleId = useId()
  return (
    <section aria-labelledby={titleId} style={{ overflowWrap: 'anywhere' }}>
      <h2 id={titleId}>{title}</h2>
      {children}
    </section>
  )
}
