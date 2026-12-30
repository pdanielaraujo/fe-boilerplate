import { useId } from 'react'
import type { ReactNode } from 'react'

export type AccordionProps = {
  items: readonly { id: string; title: string; content: ReactNode }[]
  multiple?: boolean
}

export function Accordion({ items, multiple = false }: AccordionProps) {
  const group = useId()
  return (
    <div style={{ overflowWrap: 'anywhere' }}>
      {items.map(({ id, title, content }) => (
        <details key={id} name={multiple ? undefined : group}>
          <summary>{title}</summary>
          <div>{content}</div>
        </details>
      ))}
    </div>
  )
}
