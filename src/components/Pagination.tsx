import { Button } from '../design-system'
import { PaginationBar, PaginationControls, RangeLabel } from './Pagination.styles'

interface PaginationProps {
  page: number
  pageSize: number
  totalItems: number
  totalPages: number
  onPageChange(page: number): void
}

/** Pagination controls for the backend-driven resources list. */
export function Pagination({
  page,
  pageSize,
  totalItems,
  totalPages,
  onPageChange,
}: PaginationProps) {
  const firstItem = totalItems === 0 ? 0 : (page - 1) * pageSize + 1
  const lastItem = Math.min(page * pageSize, totalItems)

  return (
    <PaginationBar>
      <RangeLabel>
        {totalItems === 0
          ? 'No resources'
          : `Showing ${firstItem}–${lastItem} of ${totalItems}`}
      </RangeLabel>
      <PaginationControls>
        <Button
          type="button"
          variant="secondary"
          size="small"
          onClick={() => onPageChange(page - 1)}
          disabled={page <= 1}
        >
          Previous
        </Button>
        <RangeLabel aria-live="polite">
          Page {page} of {totalPages}
        </RangeLabel>
        <Button
          type="button"
          variant="secondary"
          size="small"
          onClick={() => onPageChange(page + 1)}
          disabled={page >= totalPages}
        >
          Next
        </Button>
      </PaginationControls>
    </PaginationBar>
  )
}
