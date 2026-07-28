import { ModuleProgress } from '../../components/ModuleProgress'
import { PageHeader } from '../../components/PageHeader'
import {
  SectionHeader,
  SectionTitle,
} from '../../components/SectionHeader.styles'
import { StatusBadge } from '../../components/StatusBadge'
import { SummaryItem } from '../../components/SummaryItem'
import { SummaryList } from '../../components/SummaryList'
import { Card } from '../../design-system'
import { countCompletedModules } from '../../domain/completeness'
import {
  resolveBasicInfo,
  resolveProjectDetails,
} from '../../domain/moduleValues'
import { useResourceEditBuffer } from '../../state/useResourceEditBuffer'
import { formatDateTime } from '../../utils/formatters'
import { useResourceContext } from '../ResourceLayout/resourceOutletContext'
import { BasicInfoSummary } from './BasicInfoSummary'
import { DetailsStack } from './ResourceDetailsPage.styles'
import { ProjectDetailsSummary } from './ProjectDetailsSummary'

/**
 * Shows the values the user is currently working with: buffered edits win over
 * the persisted ones and are flagged as unsaved, so the summary never disagrees
 * with what the module forms are showing.
 */
export function ResourceDetailsPage() {
  const { resource, resourceId } = useResourceContext()
  const { basicInfoDraft, projectDetailsDraft } = useResourceEditBuffer(resourceId)

  return (
    <>
      <PageHeader
        title={resource.name}
        description="Summary of both modules and the current completion state."
        backTo={`/resources/${resourceId}`}
        backLabel="Back to overview"
        meta={<StatusBadge status={resource.status} />}
      />

      <DetailsStack>
        <Card variant="outline">
          <SectionHeader>
            <SectionTitle>Resource</SectionTitle>
          </SectionHeader>
          <SummaryList>
            <SummaryItem
              label="Status"
              value={<StatusBadge status={resource.status} />}
            />
            <SummaryItem
              label="Modules"
              value={
                <ModuleProgress completedCount={countCompletedModules(resource)} />
              }
            />
            <SummaryItem label="Resource ID" value={resource.resourceId} />
            <SummaryItem label="Created" value={formatDateTime(resource.createdAt)} />
            <SummaryItem
              label="Last updated"
              value={formatDateTime(resource.updatedAt)}
            />
          </SummaryList>
        </Card>

        <BasicInfoSummary
          basicInfo={resolveBasicInfo(resource, basicInfoDraft)}
          hasUnsavedChanges={basicInfoDraft !== undefined}
        />
        <ProjectDetailsSummary
          projectDetails={resolveProjectDetails(resource, projectDetailsDraft)}
          hasUnsavedChanges={projectDetailsDraft !== undefined}
        />
      </DetailsStack>
    </>
  )
}
