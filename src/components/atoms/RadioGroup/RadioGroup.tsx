import { useId } from 'react'

export type RadioOption = {
  value: string
  label: string
  disabled?: boolean
}

export type RadioGroupProps = {
  name?: string
  options?: RadioOption[]
  value?: string
  onChange?: (value: string) => void
}

export function RadioGroup({ name, options = [], value, onChange }: RadioGroupProps) {
  const generatedName = useId()
  const groupName = name ?? `radio-${generatedName}`

  return (
    <div role="radiogroup">
      {options.map((option, index) => {
        const id = `${groupName}-${index}`

        return (
          <div key={option.value}>
            <input
              id={id}
              type="radio"
              name={groupName}
              value={option.value}
              checked={value === option.value}
              disabled={option.disabled}
              onChange={(event) => onChange?.(event.currentTarget.value)}
            />
            <label htmlFor={id}>{option.label}</label>
          </div>
        )
      })}
    </div>
  )
}
