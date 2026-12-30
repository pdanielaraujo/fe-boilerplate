import { describe, expect, it } from 'vitest'

import { exampleSchema } from '../exampleSchema'

const validValues = {
  name: 'Example',
  amount: '12.50',
  percentage: '42.5',
}

describe('exampleSchema', () => {
  it('rejects percentages outside the inclusive 0 to 100 range', () => {
    expect(exampleSchema.safeParse({ ...validValues, percentage: '100.01' }).success).toBe(false)
    expect(exampleSchema.safeParse({ ...validValues, percentage: '-0.01' }).success).toBe(false)
  })

  it('accepts valid string values', () => {
    expect(exampleSchema.safeParse(validValues)).toEqual({ success: true, data: validValues })
  })
})
