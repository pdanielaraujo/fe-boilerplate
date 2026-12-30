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

export type RhfFieldRenderProps<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
> = {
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
  render: (props: RhfFieldRenderProps<TFieldValues, TName>) => ReactNode
}

export function RhfField<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
>({ control, name, label, description, render }: RhfFieldProps<TFieldValues, TName>): ReactElement {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <FormField id={String(name)} label={label} description={description}>
          {render({ field, fieldState })}
        </FormField>
      )}
    />
  )
}
