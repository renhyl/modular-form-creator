import { PageHeader } from '../../components/PageHeader'
import { StatusBadge } from '../../components/StatusBadge'
import { useResourceContext } from '../ResourceLayout/resourceOutletContext'
import { BasicInfoForm } from './BasicInfoForm'

export function BasicInfoPage() {
  const { resource, resourceId } = useResourceContext()

  return (
    <>
      <PageHeader
        title="Basic Info"
        description={`Ownership and priority for “${resource.name}”.`}
        backTo={`/resources/${resourceId}`}
        backLabel="Back to overview"
        meta={<StatusBadge status={resource.status} />}
      />
      <BasicInfoForm resource={resource} resourceId={resourceId} />
    </>
  )
}
