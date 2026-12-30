import type { ReactElement, ReactNode } from 'react'
import { Controller } from 'react-hook-form'
import type {
  Control,
  ControllerFieldState,
  ControllerRenderProps,
  FieldPath,
  FieldValues,
} from 'react-hook-form'

import { FormField } from '../FormField/FormField'
import type { FormFieldRenderProps } from '../FormField/FormField'

export type RhfFieldRenderProps<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
> = FormFieldRenderProps & {
  field: ControllerRenderProps<TFieldValues, TName>
  fieldState: ControllerFieldState
}

export type RhfFieldProps<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
> = {
  control: Control<TFieldValues>
  name: TName
  label: string
  description?: string
  required?: boolean
  render: (props: RhfFieldRenderProps<TFieldValues, TName>) => ReactNode
}

export function RhfField<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
>({ control, name, label, description, required, render }: RhfFieldProps<TFieldValues, TName>): ReactElement {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <FormField
          id={String(name)}
          label={label}
          description={description}
          error={fieldState.error?.message}
          invalid={fieldState.invalid}
          required={required}
        >
          {(formFieldProps) => render({ field, fieldState, ...formFieldProps })}
        </FormField>
      )}
    />
  )
}
