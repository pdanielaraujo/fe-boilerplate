import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it, vi } from 'vitest'

import { Toast } from '..'

it.each([
  ['error', 'alert', 'Error'],
  ['warning', 'status', 'Warning'],
  ['success', 'status', 'Success'],
] as const)('labels and dismisses a %s notification', async (variant, role, label) => {
  const user = userEvent.setup()
  const onDismiss = vi.fn()
  render(<Toast variant={variant} message="Example" onDismiss={onDismiss} />)

  expect(screen.getByRole(role)).toHaveTextContent(label + ': Example')
  await user.tab()
  await user.keyboard('{Enter}')
  expect(onDismiss).toHaveBeenCalledOnce()
})
