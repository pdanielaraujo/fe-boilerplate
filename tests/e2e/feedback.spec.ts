import { expect, test } from '@playwright/test'

test.use({ viewport: { width: 320, height: 568 } })

test('discarding a draft requires confirmation and preserves rows', async ({ page }) => {
  await page.goto('/')
  const name = page.getByRole('textbox', { name: 'Name' })
  const trigger = page.getByRole('button', { name: 'Discard draft' })
  const dialog = page.getByRole('dialog', { name: 'Discard draft?' })

  await name.fill('Draft')
  await trigger.click()
  await expect(dialog).toBeInViewport({ ratio: 1 })
  await expect(dialog.getByRole('button', { name: 'Cancel' })).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(trigger).toBeFocused()
  await expect(name).toHaveValue('Draft')

  await trigger.click()
  await dialog.getByRole('button', { name: 'Discard' }).click()
  await expect(dialog).toBeHidden()
  await expect(name).toHaveValue('')
  await expect(page.getByRole('cell', { name: 'Starter row' })).toBeVisible()
  await expect(page.getByRole('status')).toContainText('Warning: Draft discarded')
  await expect(page.getByRole('status')).toBeInViewport({ ratio: 1 })
  await page.getByRole('button', { name: 'Dismiss' }).click()
  await expect(page.getByRole('status')).toHaveCount(0)
})

test('row feedback changes from an error to success', async ({ page }) => {
  await page.goto('/')
  const submit = page.getByRole('button', { name: 'Add row' })
  await submit.click()
  await expect(page.getByRole('alert').filter({ hasText: 'Error:' })).toBeVisible()
  await page.getByRole('textbox', { name: 'Name' }).fill('New row')
  await page.getByRole('spinbutton', { name: 'Amount' }).fill('15')
  await page.getByRole('spinbutton', { name: 'Percentage' }).fill('25')
  await submit.click()
  await expect(page.getByRole('status')).toHaveText('Success: Row added.')
  await expect(page.getByRole('cell', { name: 'New row' })).toBeVisible()
})
