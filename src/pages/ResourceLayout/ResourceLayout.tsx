import { Outlet, useParams } from 'react-router-dom'
import { getErrorMessage, isNotFoundError } from '../../api/ApiError'
import { ButtonLink } from '../../components/ButtonLink'
import { EmptyState } from '../../components/EmptyState'
import { ErrorBanner } from '../../components/ErrorBanner'
import { useResourceQuery } from '../../queries/useResourceQuery'
import { ResourceLayoutSkeleton } from './ResourceLayoutSkeleton'
import { ResourceUnsavedChangesBar } from './ResourceUnsavedChangesBar'
import type { ResourceOutletContext } from './resourceOutletContext'

/**
 * Data boundary for every resource page. Loading, not-found and failure states
 * are handled once here so the pages below only ever deal with a real resource.
 */
export function ResourceLayout() {
  const { resourceId = '' } = useParams()
  const { data: resource, isPending, isError, error, refetch } = useResourceQuery(resourceId)

  if (isPending) {
    return <ResourceLayoutSkeleton />
  }

  if (isError) {
    if (isNotFoundError(error)) {
      return (
        <EmptyState
          icon="🔍"
          title="Resource not found"
          description="This resource does not exist, or it may have been deleted."
          action={
            <ButtonLink to="/resources" variant="primary">
              Back to resources
            </ButtonLink>
          }
        />
      )
    }

    return (
      <ErrorBanner
        title="Could not load this resource"
        message={getErrorMessage(error)}
        onRetry={() => void refetch()}
      />
    )
  }

  const context: ResourceOutletContext = { resource, resourceId }

  return (
    <>
      <Outlet context={context} />
      <ResourceUnsavedChangesBar resource={resource} resourceId={resourceId} />
    </>
  )
}
