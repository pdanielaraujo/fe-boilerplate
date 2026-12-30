import { createColumnHelper } from '@tanstack/react-table'

import { dataTableFeatures, DataTable } from '../index'
import type { DataTableColumn } from '../index'
import { exampleSchema } from '../../../features/example/exampleSchema'
import type { ExampleFormValues } from '../../../features/example/exampleSchema'

type ExampleRow = {
  id: string
  label: string
}

const columnHelper = createColumnHelper<typeof dataTableFeatures, ExampleRow>()
const columns = [columnHelper.accessor('label', { header: 'Label' })] as DataTableColumn<ExampleRow>[]

export function OrganismsContract() {
  const parsed = exampleSchema.safeParse({ name: 'Example', amount: '10.00', percentage: '25' })
  const values: ExampleFormValues = parsed.success
    ? parsed.data
    : { name: '', amount: '', percentage: '' }

  return (
    <>
      <DataTable<ExampleRow> data={[]} columns={columns} caption="Empty examples" />
      <DataTable<ExampleRow> data={[{ id: '1', label: values.name }]} columns={columns} caption="Examples" />
    </>
  )
}
