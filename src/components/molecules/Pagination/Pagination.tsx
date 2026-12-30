import { Button } from '../../atoms'
import './Pagination.css'

export type PaginationProps = {
  page: number
  pageCount: number
  onPageChange: (page: number) => void
  label?: string
}

export function Pagination({ page, pageCount, onPageChange, label = 'Pagination' }: PaginationProps) {
  if (pageCount <= 1) return null
  const current = Math.max(1, Math.min(page, pageCount))

  return (
    <nav aria-label={label} className="pagination">
      <Button disabled={current === 1} onClick={() => onPageChange(current - 1)}>
        Previous
      </Button>
      <span aria-live="polite" aria-atomic="true">Page {current} of {pageCount}</span>
      <Button disabled={current === pageCount} onClick={() => onPageChange(current + 1)}>
        Next
      </Button>
    </nav>
  )
}
