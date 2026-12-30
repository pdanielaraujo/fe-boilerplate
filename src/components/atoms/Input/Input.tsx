import { forwardRef, useId } from 'react'
import type { InputHTMLAttributes } from 'react'

import { FormError } from '../FormError/FormError'

export type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string
  error?: string
  description?: string
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      id,
      label,
      error,
      description,
      'aria-describedby': ariaDescribedBy,
      'aria-invalid': ariaInvalid,
      ...props
    },
    ref,
  ) => {
    const generatedId = useId()
    const inputId = id ?? `input-${generatedId}`
    const descriptionId = `${inputId}-description`
    const errorId = `${inputId}-error`
    const describedBy = [
      ariaDescribedBy,
      description ? descriptionId : undefined,
      error ? errorId : undefined,
    ]
      .filter(Boolean)
      .join(' ') || undefined

    return (
      <>
        {label ? <label htmlFor={inputId}>{label}</label> : null}
        <input
          ref={ref}
          id={inputId}
          aria-describedby={describedBy}
          aria-invalid={ariaInvalid ?? (error ? true : undefined)}
          {...props}
        />
        {description ? <p id={descriptionId}>{description}</p> : null}
        {error ? <FormError id={errorId}>{error}</FormError> : null}
      </>
    )
  },
)

Input.displayName = 'Input'
