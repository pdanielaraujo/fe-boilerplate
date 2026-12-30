import { forwardRef } from 'react'

import { NumberInput } from './NumberInput'
import type { StringNumberInputProps } from './NumberInput'

export const CurrencyInput = forwardRef<HTMLInputElement, StringNumberInputProps>(
  ({ inputMode = 'decimal', step = 0.01, min = 0, ...props }, ref) => (
    <NumberInput
      ref={ref}
      inputMode={inputMode}
      step={step}
      min={min}
      {...props}
    />
  ),
)

CurrencyInput.displayName = 'CurrencyInput'
