import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Input } from '../Input/Input'

describe('Input', () => {
  it('associates its label with the input', () => {
    render(<Input id="email" label="Email address" />)

    expect(screen.getByLabelText('Email address')).toHaveAttribute('id', 'email')
  })
})
