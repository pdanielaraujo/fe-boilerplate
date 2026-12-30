import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { PercentageInput } from '../NumberInput/PercentageInput'

describe('PercentageInput', () => {
  it('exposes percentage numeric constraints', () => {
    render(<PercentageInput aria-label="Completion percentage" />)

    expect(screen.getByRole('spinbutton', { name: 'Completion percentage' })).toHaveAttribute(
      'type',
      'number',
    )
    expect(screen.getByRole('spinbutton')).toHaveAttribute('min', '0')
    expect(screen.getByRole('spinbutton')).toHaveAttribute('max', '100')
    expect(screen.getByRole('spinbutton')).toHaveAttribute('step', '0.01')
  })
})
