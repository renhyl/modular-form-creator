import { ModuleStatusBadge } from '../../components/ModuleStatusBadge'
import {
  SectionHeader,
  SectionTitle,
} from '../../components/SectionHeader.styles'
import { SummaryItem } from '../../components/SummaryItem'
import { SummaryList } from '../../components/SummaryList'
import { Badge, Card } from '../../design-system'
import { isBasicInfoComplete } from '../../domain/completeness'
import { EMPTY_VALUE_LABEL, getPriorityLabel } from '../../domain/options'
import type { BasicInfo } from '../../domain/resource.types'

interface BasicInfoSummaryProps {
  basicInfo: BasicInfo
  hasUnsavedChanges: boolean
}

export function BasicInfoSummary({
  basicInfo,
  hasUnsavedChanges,
}: BasicInfoSummaryProps) {
  return (
    <Card variant="elevated">
      <SectionHeader>
        <SectionTitle>Basic Info</SectionTitle>
        {hasUnsavedChanges ? <Badge variant="warning">Unsaved</Badge> : null}
        <ModuleStatusBadge isComplete={isBasicInfoComplete(basicInfo)} />
      </SectionHeader>
      <SummaryList>
        <SummaryItem
          label="Resource name"
          value={basicInfo.resourceName || EMPTY_VALUE_LABEL}
          isEmpty={!basicInfo.resourceName}
        />
        <SummaryItem
          label="Owner"
          value={basicInfo.owner || EMPTY_VALUE_LABEL}
          isEmpty={!basicInfo.owner}
        />
        <SummaryItem
          label="Email"
          value={basicInfo.email || EMPTY_VALUE_LABEL}
          isEmpty={!basicInfo.email}
        />
        <SummaryItem
          label="Priority"
          value={getPriorityLabel(basicInfo.priority)}
          isEmpty={!basicInfo.priority}
        />
        <SummaryItem
          label="Description"
          value={basicInfo.description || EMPTY_VALUE_LABEL}
          isEmpty={!basicInfo.description}
        />
      </SummaryList>
    </Card>
  )
}
