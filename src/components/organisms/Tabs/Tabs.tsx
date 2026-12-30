import { useId, useRef, useState } from 'react'
import type { KeyboardEvent, ReactNode } from 'react'
import { Button } from '../../atoms'
import './Tabs.css'

export type TabsProps = {
  label: string
  items: readonly { id: string; label: string; content: ReactNode }[]
  defaultId?: string
}

export function Tabs({ label, items, defaultId }: TabsProps) {
  const prefix = useId()
  const buttons = useRef<(HTMLButtonElement | null)[]>([])
  const [selected, setSelected] = useState(defaultId ?? items[0]?.id)
  const active = items.find((item) => item.id === selected) ?? items[0]
  if (!active) return null

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = items.length - 1
    const targets: Record<string, number> = {
      Home: 0,
      End: last,
      ArrowLeft: index === 0 ? last : index - 1,
      ArrowRight: index === last ? 0 : index + 1,
    }
    const next = targets[event.key]
    if (next === undefined) return
    event.preventDefault()
    buttons.current[next]?.focus()
  }

  return (
    <div className="tabs">
      <div role="tablist" aria-label={label}>
        {items.map(({ id, label }, index) => (
          <Button
            key={id}
            ref={(button) => { buttons.current[index] = button }}
            role="tab"
            id={`${prefix}-tab-${id}`}
            aria-controls={`${prefix}-panel-${id}`}
            aria-selected={active.id === id}
            tabIndex={active.id === id ? 0 : -1}
            onFocus={() => setSelected(id)}
            onClick={() => setSelected(id)}
            onKeyDown={(event) => navigate(event, index)}
          >
            {label}
          </Button>
        ))}
      </div>
      {items.map(({ id, content }) => (
        <div
          key={id}
          role="tabpanel"
          id={`${prefix}-panel-${id}`}
          aria-labelledby={`${prefix}-tab-${id}`}
          hidden={active.id !== id}
          tabIndex={0}
        >
          {content}
        </div>
      ))}
    </div>
  )
}
