import { forwardRef } from 'react'

import { NumberInput } from './NumberInput'
import type { StringNumberInputProps } from './NumberInput'

export const PercentageInput = forwardRef<HTMLInputElement, StringNumberInputProps>(
  ({ inputMode = 'decimal', min = 0, max = 100, step = 0.01, ...props }, ref) => (
    <NumberInput
      ref={ref}
      inputMode={inputMode}
      min={min}
      max={max}
      step={step}
      {...props}
    />
  ),
)

PercentageInput.displayName = 'PercentageInput'
