import { ModuleStatusBadge } from '../../components/ModuleStatusBadge'
import {
  SectionHeader,
  SectionTitle,
} from '../../components/SectionHeader.styles'
import { SummaryItem } from '../../components/SummaryItem'
import { SummaryList } from '../../components/SummaryList'
import { Badge, Card } from '../../design-system'
import { isProjectDetailsComplete } from '../../domain/completeness'
import { EMPTY_VALUE_LABEL, getProjectCategoryLabel } from '../../domain/options'
import type { ProjectDetails } from '../../domain/resource.types'

interface ProjectDetailsSummaryProps {
  projectDetails: ProjectDetails
  hasUnsavedChanges: boolean
}

export function ProjectDetailsSummary({
  projectDetails,
  hasUnsavedChanges,
}: ProjectDetailsSummaryProps) {
  const hasTeamMembers = projectDetails.options.length > 0

  return (
    <Card variant="elevated">
      <SectionHeader>
        <SectionTitle>Project Details</SectionTitle>
        {hasUnsavedChanges ? <Badge variant="warning">Unsaved</Badge> : null}
        <ModuleStatusBadge isComplete={isProjectDetailsComplete(projectDetails)} />
      </SectionHeader>
      <SummaryList>
        <SummaryItem
          label="Project name"
          value={projectDetails.projectName || EMPTY_VALUE_LABEL}
          isEmpty={!projectDetails.projectName}
        />
        <SummaryItem
          label="Budget"
          value={projectDetails.budget || EMPTY_VALUE_LABEL}
          isEmpty={!projectDetails.budget}
        />
        <SummaryItem
          label="Category"
          value={getProjectCategoryLabel(projectDetails.category)}
          isEmpty={!projectDetails.category}
        />
        <SummaryItem
          label="Team members"
          value={
            hasTeamMembers ? projectDetails.options.join(', ') : EMPTY_VALUE_LABEL
          }
          isEmpty={!hasTeamMembers}
        />
      </SummaryList>
    </Card>
  )
}
