import type { ReactElement, ReactNode } from 'react'

import { FormError } from '../../atoms/FormError/FormError'
import { createFormFieldIds } from '../../../lib/forms/createFormFieldIds'

import './FormField.css'

export type FormFieldRenderProps = {
  inputId: string
  describedBy?: string
  required: boolean
  invalid: boolean
}

export type FormFieldProps = {
  id: string
  label: string
  description?: string
  error?: string
  invalid?: boolean
  required?: boolean
  children: (props: FormFieldRenderProps) => ReactNode
}

export function FormField({
  id,
  label,
  description,
  error,
  invalid,
  required = false,
  children,
}: FormFieldProps): ReactElement {
  const { inputId, descriptionId, errorId } = createFormFieldIds(id)
  const describedBy = [description ? descriptionId : undefined, error ? errorId : undefined]
    .filter(Boolean)
    .join(' ') || undefined

  return (
    <div className="form-field" role="group" aria-describedby={describedBy}>
      <label htmlFor={inputId}>
        {label}
        {required ? <span aria-hidden="true"> *</span> : null}
      </label>
      {children({
        inputId,
        describedBy,
        required,
        invalid: invalid ?? Boolean(error),
      })}
      {description ? <p id={descriptionId}>{description}</p> : null}
      {error ? <FormError id={errorId}>{error}</FormError> : null}
    </div>
  )
}
