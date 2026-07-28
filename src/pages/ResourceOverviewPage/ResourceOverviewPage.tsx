import { ButtonLink } from '../../components/ButtonLink'
import { ModuleCard } from '../../components/ModuleCard'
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
import {
  countCompletedModules,
  isBasicInfoComplete,
  isProjectDetailsComplete,
  isProjectDetailsUnlocked,
} from '../../domain/completeness'
import { useResourceEditBuffer } from '../../state/useResourceEditBuffer'
import { formatDateTime } from '../../utils/formatters'
import { useResourceContext } from '../ResourceLayout/resourceOutletContext'
import { ProvisionPanel } from './ProvisionPanel'
import { ModulesGrid, OverviewStack } from './ResourceOverviewPage.styles'

export function ResourceOverviewPage() {
  const { resource, resourceId } = useResourceContext()
  const { basicInfoDraft, projectDetailsDraft } = useResourceEditBuffer(resourceId)

  const basicInfoComplete = isBasicInfoComplete(resource.basicInfo)
  const projectDetailsComplete = isProjectDetailsComplete(resource.projectDetails)
  const projectDetailsUnlocked = isProjectDetailsUnlocked(resource)

  return (
    <>
      <PageHeader
        title={resource.name}
        backTo="/resources"
        backLabel="Back to resources"
        meta={<StatusBadge status={resource.status} />}
        actions={
          <ButtonLink to={`/resources/${resourceId}/details`}>
            View details
          </ButtonLink>
        }
      />

      <OverviewStack>
        <Card variant="outline">
          <SectionHeader>
            <SectionTitle>Progress</SectionTitle>
          </SectionHeader>
          <SummaryList>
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

        <ModulesGrid>
          <ModuleCard
            title="Basic Info"
            description="Owner, contact email, description and priority."
            to={`/resources/${resourceId}/basic-info`}
            actionLabel={basicInfoComplete ? 'Edit Basic Info' : 'Fill in Basic Info'}
            isComplete={basicInfoComplete}
            isLocked={false}
            hasUnsavedChanges={basicInfoDraft !== undefined}
          />
          <ModuleCard
            title="Project Details"
            description="Project name, budget, category and team members."
            to={`/resources/${resourceId}/project-details`}
            actionLabel={
              projectDetailsComplete ? 'Edit Project Details' : 'Fill in Project Details'
            }
            isComplete={projectDetailsComplete}
            isLocked={!projectDetailsUnlocked}
            lockedHint="Complete Basic Info first — the backend rejects Project Details updates until then."
            hasUnsavedChanges={projectDetailsDraft !== undefined}
          />
        </ModulesGrid>

        <ProvisionPanel resource={resource} resourceId={resourceId} />
      </OverviewStack>
    </>
  )
}
