import { useState } from 'react'
import type { FieldError, Resolver } from 'react-hook-form'
import { useForm } from 'react-hook-form'
import { createColumnHelper } from '@tanstack/react-table'

import {
  Button,
  CurrencyInput,
  Input,
  PercentageInput,
} from '../../components/atoms'
import { FormField } from '../../components/molecules'
import { dataTableFeatures, DataTable } from '../../components/organisms'
import type { DataTableColumn } from '../../components/organisms'
import { exampleSchema } from './exampleSchema'
import type { ExampleFormValues } from './exampleSchema'
import { useAppStore } from '../../stores/useAppStore'

import './exampleFeature.css'

type ExampleRow = ExampleFormValues & { id: string }

const initialRows: ExampleRow[] = [
  { id: 'example-1', name: 'Starter row', amount: '100.00', percentage: '25' },
]

const columnHelper = createColumnHelper<typeof dataTableFeatures, ExampleRow>()
const columns = [
  columnHelper.accessor('name', { header: 'Name' }),
  columnHelper.accessor('amount', { header: 'Amount' }),
  columnHelper.accessor('percentage', { header: 'Percentage' }),
] as DataTableColumn<ExampleRow>[]

const exampleResolver: Resolver<ExampleFormValues> = async (values) => {
  const result = exampleSchema.safeParse(values)

  if (result.success) {
    return { values: result.data, errors: {} }
  }

  const errors = result.error.issues.reduce<Record<string, FieldError>>((fieldErrors, issue) => {
    const field = issue.path[0]
    if (typeof field === 'string' && !fieldErrors[field]) {
      fieldErrors[field] = { type: 'zod', message: issue.message }
    }
    return fieldErrors
  }, {})

  return { values: {}, errors }
}

export function ExampleFeature() {
  const [rows, setRows] = useState(initialRows)
  const { isSidebarOpen, toggleSidebar } = useAppStore()
  const form = useForm<ExampleFormValues>({
    defaultValues: { name: '', amount: '', percentage: '' },
    resolver: exampleResolver,
  })

  const onSubmit = (values: ExampleFormValues) => {
    setRows((currentRows) => [...currentRows, { ...values, id: `example-${currentRows.length + 1}` }])
    form.reset()
  }

  return (
    <section>
      <h1>React Project Foundation</h1>
      <p>Local example feature with typed table and form integrations.</p>
      <Button onClick={toggleSidebar} aria-expanded={isSidebarOpen}>
        Toggle status panel
      </Button>
      {isSidebarOpen ? <aside aria-label="Status panel">Example status: ready</aside> : null}
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <FormField
          id="example-name"
          label="Name"
          error={form.formState.errors.name?.message}
          invalid={Boolean(form.formState.errors.name)}
          required
        >
          {({ inputId, describedBy, required, invalid }) => (
            <Input
              ref={form.register('name').ref}
              id={inputId}
              name="name"
              value={form.watch('name')}
              onChange={form.register('name').onChange}
              onBlur={form.register('name').onBlur}
              aria-describedby={describedBy}
              aria-invalid={invalid}
              aria-required={required}
              required={required}
            />
          )}
        </FormField>
        <FormField
          id="example-amount"
          label="Amount"
          error={form.formState.errors.amount?.message}
          invalid={Boolean(form.formState.errors.amount)}
          required
        >
          {({ inputId, describedBy, required, invalid }) => (
            <CurrencyInput
              ref={form.register('amount').ref}
              id={inputId}
              name="amount"
              value={form.watch('amount')}
              onChange={form.register('amount').onChange}
              onBlur={form.register('amount').onBlur}
              aria-describedby={describedBy}
              aria-invalid={invalid}
              aria-required={required}
              required={required}
            />
          )}
        </FormField>
        <FormField
          id="example-percentage"
          label="Percentage"
          error={form.formState.errors.percentage?.message}
          invalid={Boolean(form.formState.errors.percentage)}
          required
        >
          {({ inputId, describedBy, required, invalid }) => (
            <PercentageInput
              ref={form.register('percentage').ref}
              id={inputId}
              name="percentage"
              value={form.watch('percentage')}
              onChange={form.register('percentage').onChange}
              onBlur={form.register('percentage').onBlur}
              aria-describedby={describedBy}
              aria-invalid={invalid}
              aria-required={required}
              required={required}
            />
          )}
        </FormField>
        <Button type="submit">Add row</Button>
      </form>
      <DataTable
        data={rows}
        columns={columns}
        caption="Example local data"
      />
    </section>
  )
}
