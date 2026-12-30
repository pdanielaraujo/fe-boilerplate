import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it } from 'vitest'
import { Tabs } from '..'

it('moves focus and selection together, including after a tab is removed', async () => {
  const user = userEvent.setup()
  const items = [
    { id: 'one', label: 'First', content: 'One' },
    { id: 'two', label: 'Second', content: 'Two' },
    { id: 'three', label: 'Third', content: 'Three' },
  ]
  const { rerender } = render(<Tabs label="Example" items={items} />)
  await user.tab()
  await user.keyboard('{End}')
  expect(screen.getByRole('tab', { selected: true, name: 'Third' })).toHaveFocus()
  await user.keyboard('{ArrowRight}')
  expect(screen.getByRole('tabpanel', { name: 'First' })).toHaveTextContent('One')
  await user.keyboard('{ArrowRight}')
  expect(screen.getByRole('tab', { selected: true, name: 'Second' })).toHaveFocus()
  rerender(<Tabs label="Example" items={items.slice(0, 1)} />)
  expect(screen.getByRole('tab', { name: 'First' })).toHaveAttribute('tabindex', '0')
})
