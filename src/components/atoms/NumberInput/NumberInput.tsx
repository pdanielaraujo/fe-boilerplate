import { forwardRef } from 'react'
import type { InputHTMLAttributes } from 'react'

export type StringNumberInputProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'type' | 'value' | 'defaultValue'
> & {
  value?: string
  defaultValue?: string
}

export const NumberInput = forwardRef<HTMLInputElement, StringNumberInputProps>(
  ({ inputMode = 'decimal', ...props }, ref) => (
    <input ref={ref} type="number" inputMode={inputMode} {...props} />
  ),
)

NumberInput.displayName = 'NumberInput'
