import { AppSelect } from '../../components/AppSelect'
import { Input } from '../../design-system'
import type { ResourceStatus } from '../../domain/resource.types'
import { FiltersBar, SearchField, SelectField } from './ResourceFilters.styles'

const STATUS_OPTIONS = [
  { value: '', label: 'All statuses' },
  { value: 'draft', label: 'Draft' },
  { value: 'completed', label: 'Completed' },
]

const SORT_OPTIONS = [
  { value: 'desc', label: 'Newest first' },
  { value: 'asc', label: 'Oldest first' },
]

interface ResourceFiltersProps {
  nameInput: string
  status: ResourceStatus | ''
  sortOrder: 'asc' | 'desc'
  onNameChange(value: string): void
  onStatusChange(value: string): void
  onSortOrderChange(value: string): void
}

/** Filter controls. Every value is forwarded to the backend, not applied locally. */
export function ResourceFilters({
  nameInput,
  status,
  sortOrder,
  onNameChange,
  onStatusChange,
  onSortOrderChange,
}: ResourceFiltersProps) {
  return (
    <FiltersBar>
      <SearchField>
        <Input
          label="Search"
          type="search"
          placeholder="Search by name"
          value={nameInput}
          onChange={(event) => onNameChange(event.target.value)}
        />
      </SearchField>
      <SelectField>
        <AppSelect
          label="Status"
          options={STATUS_OPTIONS}
          value={status}
          onChange={(event) => onStatusChange(event.target.value)}
        />
      </SelectField>
      <SelectField>
        <AppSelect
          label="Sort"
          options={SORT_OPTIONS}
          value={sortOrder}
          onChange={(event) => onSortOrderChange(event.target.value)}
        />
      </SelectField>
    </FiltersBar>
  )
}
