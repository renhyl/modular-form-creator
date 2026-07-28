import { PageHeader } from '../../components/PageHeader'
import { StatusBadge } from '../../components/StatusBadge'
import { isProjectDetailsUnlocked } from '../../domain/completeness'
import { useResourceContext } from '../ResourceLayout/resourceOutletContext'
import { ProjectDetailsForm } from './ProjectDetailsForm'
import { ProjectDetailsLocked } from './ProjectDetailsLocked'

export function ProjectDetailsPage() {
  const { resource, resourceId } = useResourceContext()
  const isUnlocked = isProjectDetailsUnlocked(resource)

  return (
    <>
      <PageHeader
        title="Project Details"
        description={`Scope, budget and team for “${resource.name}”.`}
        backTo={`/resources/${resourceId}`}
        backLabel="Back to overview"
        meta={<StatusBadge status={resource.status} />}
      />
      {isUnlocked ? (
        <ProjectDetailsForm resource={resource} resourceId={resourceId} />
      ) : (
        <ProjectDetailsLocked resourceId={resourceId} />
      )}
    </>
  )
}
