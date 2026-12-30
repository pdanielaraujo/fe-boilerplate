import type { ColumnDef, RowData } from '@tanstack/react-table'
import { flexRender, tableFeatures, useTable as useReactTable } from '@tanstack/react-table'
import type { ReactElement } from 'react'

import './DataTable.css'

export const dataTableFeatures = tableFeatures({})

export type DataTableColumn<TData extends RowData> = ColumnDef<typeof dataTableFeatures, TData, unknown>

export type DataTableProps<TData extends RowData> = {
  data: TData[]
  columns: DataTableColumn<TData>[]
  caption: string
}

export function DataTable<TData extends object>({
  data,
  columns,
  caption,
}: DataTableProps<TData>): ReactElement {
  const table = useReactTable({
    features: dataTableFeatures,
    data,
    columns,
  })

  return (
    <div className="data-table-overflow">
      <table>
        <caption>{caption}</caption>
        <thead>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th key={header.id} scope="col">
                  {header.isPlaceholder
                    ? null
                    : flexRender(header.column.columnDef.header, header.getContext())}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id}>
              {row.getAllCells().map((cell) => (
                <td key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
