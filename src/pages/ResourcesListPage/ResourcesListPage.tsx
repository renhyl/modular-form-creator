import { useCallback, useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { getErrorMessage } from '../../api/ApiError'
import type { ListResourcesParams } from '../../api/resources.api'
import { EmptyState } from '../../components/EmptyState'
import { ErrorBanner } from '../../components/ErrorBanner'
import { PageHeader } from '../../components/PageHeader'
import { Pagination } from '../../components/Pagination'
import { Button } from '../../design-system'
import type { Resource, ResourceStatus } from '../../domain/resource.types'
import { useDebouncedValue } from '../../hooks/useDebouncedValue'
import { useResourcesQuery } from '../../queries/useResourcesQuery'
import { CreateResourceDrawer } from './CreateResourceDrawer'
import { DeleteResourceDrawer } from './DeleteResourceDrawer'
import { ResourceFilters } from './ResourceFilters'
import { ResourceTable } from './ResourceTable'
import { ResourceTableSkeleton } from './ResourceTableSkeleton'
import { ListSection } from './ResourcesListPage.styles'

const PAGE_SIZE = 10
const SEARCH_DEBOUNCE_MS = 300

function parsePage(raw: string | null): number {
  const page = Number(raw)
  return Number.isInteger(page) && page > 0 ? page : 1
}

function parseStatus(raw: string | null): ResourceStatus | '' {
  return raw === 'draft' || raw === 'completed' ? raw : ''
}

function parseSortOrder(raw: string | null): 'asc' | 'desc' {
  return raw === 'asc' ? 'asc' : 'desc'
}

/**
 * List state lives in the URL so filters survive a refresh, are shareable, and
 * respond to the back button. The search box keeps its own immediate state and
 * is debounced into the URL to avoid a request per keystroke.
 */
export function ResourcesListPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [resourceToDelete, setResourceToDelete] = useState<Resource | null>(null)

  const nameParam = searchParams.get('name') ?? ''
  const [nameInput, setNameInput] = useState(nameParam)
  const debouncedName = useDebouncedValue(nameInput, SEARCH_DEBOUNCE_MS)

  const params: ListResourcesParams = {
    page: parsePage(searchParams.get('page')),
    pageSize: PAGE_SIZE,
    status: parseStatus(searchParams.get('status')),
    name: nameParam,
    sortOrder: parseSortOrder(searchParams.get('sortOrder')),
  }

  const updateParams = useCallback(
    (updates: Record<string, string | undefined>) => {
      setSearchParams(
        (current) => {
          const next = new URLSearchParams(current)
          for (const [key, value] of Object.entries(updates)) {
            if (value === undefined || value === '') {
              next.delete(key)
            } else {
              next.set(key, value)
            }
          }
          return next
        },
        { replace: true },
      )
    },
    [setSearchParams],
  )

  useEffect(() => {
    // Guarded so the initial render does not clear a page number arrived at
    // through a shared link or the back button.
    if (debouncedName === nameParam) {
      return
    }
    updateParams({ name: debouncedName, page: undefined })
  }, [debouncedName, nameParam, updateParams])

  const { data, isPending, isError, error, refetch } = useResourcesQuery(params)

  const hasFilters = params.name !== '' || params.status !== ''
  const isEmpty = data !== undefined && data.items.length === 0

  return (
    <>
      <PageHeader
        title="Resources"
        description="Create resources, track module progress, and complete them through provisioning."
        actions={
          <Button type="button" onClick={() => setIsCreateOpen(true)}>
            New resource
          </Button>
        }
      />

      <ResourceFilters
        nameInput={nameInput}
        status={params.status}
        sortOrder={params.sortOrder}
        onNameChange={setNameInput}
        onStatusChange={(status) => updateParams({ status, page: undefined })}
        onSortOrderChange={(sortOrder) => updateParams({ sortOrder, page: undefined })}
      />

      <ListSection>
        {isError ? (
          <ErrorBanner
            title="Could not load resources"
            message={getErrorMessage(error)}
            onRetry={() => void refetch()}
          />
        ) : null}

        {isPending ? <ResourceTableSkeleton /> : null}

        {isEmpty ? (
          <EmptyState
            title={hasFilters ? 'No matching resources' : 'No resources yet'}
            description={
              hasFilters
                ? 'Try a different search term or clear the status filter.'
                : 'Create your first resource to start the module workflow.'
            }
            action={
              hasFilters ? null : (
                <Button type="button" onClick={() => setIsCreateOpen(true)}>
                  New resource
                </Button>
              )
            }
          />
        ) : null}

        {data && data.items.length > 0 ? (
          <>
            <ResourceTable resources={data.items} onDelete={setResourceToDelete} />
            <Pagination
              page={data.pagination.page}
              pageSize={data.pagination.pageSize}
              totalItems={data.pagination.totalItems}
              totalPages={data.pagination.totalPages}
              onPageChange={(page) => updateParams({ page: String(page) })}
            />
          </>
        ) : null}
      </ListSection>

      <CreateResourceDrawer
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
      />
      <DeleteResourceDrawer
        resource={resourceToDelete}
        onClose={() => setResourceToDelete(null)}
      />
    </>
  )
}
