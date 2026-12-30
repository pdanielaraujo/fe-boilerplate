import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { FormField } from '../FormField/FormField'

describe('FormField', () => {
  it('associates field errors with the control and marks it invalid', () => {
    render(
      <FormField id="percentage" label="Percentage" error="Enter a value from 0 to 100">
        {({ inputId, describedBy, invalid }) => (
          <input
            id={inputId}
            aria-describedby={describedBy}
            aria-invalid={invalid}
            aria-label="Percentage input"
          />
        )}
      </FormField>,
    )

    const input = screen.getByRole('textbox', { name: 'Percentage input' })
    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(input.getAttribute('aria-describedby')).toBe('percentage-error')
    expect(screen.getByRole('alert')).toHaveTextContent('Enter a value from 0 to 100')
  })
})
