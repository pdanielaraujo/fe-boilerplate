import { z } from 'zod'

export const exampleSchema = z.object({
  name: z.string().trim().min(1, 'Name is required'),
  amount: z.string().refine((value) => {
    const amount = Number(value)
    return value.trim() !== '' && Number.isFinite(amount) && amount >= 0
  }, 'Amount must be a non-negative number'),
  percentage: z.string().refine((value) => {
    const percentage = Number(value)
    return value.trim() !== '' && Number.isFinite(percentage) && percentage >= 0 && percentage <= 100
  }, 'Percentage must be between 0 and 100'),
})

export type ExampleFormValues = z.infer<typeof exampleSchema>
