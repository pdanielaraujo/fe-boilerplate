import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { DataTable } from '../DataTable/DataTable'

describe('DataTable', () => {
  it('renders caption and column headers when data is empty', () => {
    render(
      <DataTable
        data={[]}
        caption="Example records"
        columns={[
          { accessorKey: 'name', header: 'Name' },
          { accessorKey: 'percentage', header: 'Percentage' },
        ]}
      />,
    )

    expect(screen.getByRole('table')).toHaveAccessibleName('Example records')
    expect(screen.getByRole('columnheader', { name: 'Name' })).toHaveAttribute('scope', 'col')
    expect(screen.getByRole('columnheader', { name: 'Percentage' })).toHaveAttribute(
      'scope',
      'col',
    )
    expect(screen.queryAllByRole('row')).toHaveLength(1)
  })
})
