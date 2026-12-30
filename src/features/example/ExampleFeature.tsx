import { useState } from 'react'
import type { FieldError, Resolver } from 'react-hook-form'
import { useForm } from 'react-hook-form'
import { createColumnHelper } from '@tanstack/react-table'

import {
  Button,
  CurrencyInput,
  Input,
  LoadingIndicator,
  PercentageInput,
} from '../../components/atoms'
import { Dialog, EmptyState, FormField, Pagination, Toast } from '../../components/molecules'
import type { ToastProps } from '../../components/molecules'
import { dataTableFeatures, DataTable } from '../../components/organisms'
import type { DataTableColumn } from '../../components/organisms'
import { exampleSchema } from './exampleSchema'
import type { ExampleFormValues } from './exampleSchema'
import { useAppStore } from '../../stores/useAppStore'

import { ExampleHelp } from './ExampleHelp'
import './exampleFeature.css'

type ExampleRow = ExampleFormValues & { id: string }

const pageSize = 2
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
  const [filter, setFilter] = useState('')
  const [page, setPage] = useState(1)
  const matches = rows.filter((row) => row.name.toLowerCase().includes(filter.trim().toLowerCase()))
  const start = (page - 1) * pageSize

  const [confirmDiscard, setConfirmDiscard] = useState(false)
  const [toast, setToast] = useState<Pick<ToastProps, 'variant' | 'message'> | null>(null)
  const { isSidebarOpen, toggleSidebar } = useAppStore()
  const form = useForm<ExampleFormValues>({
    defaultValues: { name: '', amount: '', percentage: '' },
    resolver: exampleResolver,
  })

  const onSubmit = (values: ExampleFormValues) => {
    setRows((currentRows) => [...currentRows, { ...values, id: `example-${currentRows.length + 1}` }])
    setFilter('')
    setPage(Math.ceil((rows.length + 1) / pageSize))
    form.reset()
    setToast({ variant: 'success', message: 'Row added.' })
  }

  const onInvalid = () => {
    setToast({ variant: 'error', message: 'Check the form values before adding a row.' })
  }

  return (
    <section>
      <h1>React Project Foundation</h1>
      <p>Local example feature with typed table and form integrations.</p>
      <Button onClick={toggleSidebar} aria-expanded={isSidebarOpen}>
        Toggle status panel
      </Button>
      <ExampleHelp />
      {isSidebarOpen ? <aside aria-label="Status panel">Example status: ready</aside> : null}
      <form onInvalid={onInvalid} onSubmit={form.handleSubmit(onSubmit, onInvalid)}>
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
        <Button type="submit" disabled={form.formState.isSubmitting}>Add row</Button>
        {form.formState.isSubmitting && <LoadingIndicator label="Adding row..." />}
        <Button onClick={() => setConfirmDiscard(true)}>Discard draft</Button>
      </form>
      <Dialog
        open={confirmDiscard}
        title="Discard draft?"
        closeLabel="Cancel"
        onClose={() => setConfirmDiscard(false)}
      >
        <p>This clears the form and keeps all rows in the table.</p>
        <Button onClick={() => {
          form.reset()
          setConfirmDiscard(false)
          setToast({ variant: 'warning', message: 'Draft discarded. This cannot be undone.' })
        }}>
          Discard
        </Button>
      </Dialog>
      {toast && <Toast {...toast} onDismiss={() => setToast(null)} />}
      <Input
        type="search"
        label="Filter rows by name"
        value={filter}
        onChange={(event) => {
          setFilter(event.target.value)
          setPage(1)
        }}
      />
      {matches.length ? (
        <>
          <DataTable
            data={matches.slice(start, start + pageSize)}
            columns={columns}
            caption="Example local data"
          />
          <Pagination
            page={page}
            pageCount={Math.ceil(matches.length / pageSize)}
            onPageChange={setPage}
          />
        </>
      ) : (
        <EmptyState title="No matching rows">
          <Button onClick={() => setFilter('')}>Clear filter</Button>
        </EmptyState>
      )}
    </section>
  )
}
