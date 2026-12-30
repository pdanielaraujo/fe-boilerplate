import { render, screen } from '@testing-library/react'
import { expect, it, vi } from 'vitest'
import userEvent from '@testing-library/user-event'
import { LoadingIndicator } from '../../atoms'
import { Alert, EmptyState, Pagination } from '..'

it('names the indeterminate progress bar and exposes a status', () => {
  render(<LoadingIndicator label="Saving" />)
  expect(screen.getByRole('status')).toHaveTextContent('Saving')
  expect(screen.getByRole('progressbar', { name: 'Saving' })).not.toHaveAttribute('value')
})

it('announces inline errors and labels an empty result region', () => {
  render(<EmptyState title="No rows"><Alert variant="error">Offline</Alert></EmptyState>)
  expect(screen.getByRole('region', { name: 'No rows' })).toContainElement(screen.getByRole('alert'))
  expect(screen.getByRole('alert')).toHaveTextContent('Error: Offline')
})

it('keeps pagination controlled and hides it for a single page', async () => {
  const user = userEvent.setup()
  const onPageChange = vi.fn()
  const { rerender } = render(<Pagination page={1} pageCount={3} onPageChange={onPageChange} />)
  expect(screen.getByRole('button', { name: 'Previous' })).toBeDisabled()
  await user.click(screen.getByRole('button', { name: 'Next' }))
  expect(onPageChange).toHaveBeenCalledWith(2)
  expect(screen.getByText('Page 1 of 3')).toBeVisible()
  rerender(<Pagination page={1} pageCount={1} onPageChange={onPageChange} />)
  expect(screen.queryByRole('navigation')).toBeNull()
})
