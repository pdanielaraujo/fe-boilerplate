import { forwardRef, useId } from 'react'
import type { InputHTMLAttributes } from 'react'

export type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & {
  label?: string
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ id, label, ...props }, ref) => {
    const generatedId = useId()
    const checkboxId = id ?? `checkbox-${generatedId}`

    return (
      <>
        <input ref={ref} id={checkboxId} type="checkbox" {...props} />
        {label ? <label htmlFor={checkboxId}>{label}</label> : null}
      </>
    )
  },
)

Checkbox.displayName = 'Checkbox'
