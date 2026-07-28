import { getErrorMessage } from '../../api/ApiError'
import { ErrorBanner } from '../../components/ErrorBanner'
import {
  SectionHeader,
  SectionText,
  SectionTitle,
} from '../../components/SectionHeader.styles'
import { Badge, Button, Card } from '../../design-system'
import {
  canProvision,
  isBasicInfoComplete,
  isProjectDetailsComplete,
} from '../../domain/completeness'
import type { Resource } from '../../domain/resource.types'
import { useProvisionResourceMutation } from '../../queries/useProvisionResourceMutation'
import { useToast } from '../../state/useToast'
import { PanelActions, PanelHint } from './ProvisionPanel.styles'

interface ProvisionPanelProps {
  resource: Resource
  resourceId: string
}

/**
 * Provisioning is the only status transition and it is not repeatable, so a
 * completed resource is shown a closed-out state rather than a disabled button
 * that implies the action is merely unavailable right now.
 */
export function ProvisionPanel({ resource, resourceId }: ProvisionPanelProps) {
  const { showToast } = useToast()
  const provisionMutation = useProvisionResourceMutation(resourceId)

  if (resource.status === 'completed') {
    return (
      <Card variant="outline">
        <SectionHeader>
          <SectionTitle>Provisioning</SectionTitle>
          <Badge variant="success">Completed</Badge>
        </SectionHeader>
        <SectionText>
          This resource has been provisioned. A completed resource cannot be
          provisioned again, and its modules are now edited through a session
          buffer that you submit explicitly.
        </SectionText>
      </Card>
    )
  }

  const missingModules = [
    isBasicInfoComplete(resource.basicInfo) ? null : 'Basic Info',
    isProjectDetailsComplete(resource.projectDetails) ? null : 'Project Details',
  ].filter((module): module is string => module !== null)

  const isReady = canProvision(resource)

  const handleProvision = () => {
    provisionMutation.mutate(undefined, {
      onSuccess: () => {
        showToast('success', 'Resource provisioned and marked as completed.')
      },
    })
  }

  return (
    <Card variant="outline">
      <SectionHeader>
        <SectionTitle>Provisioning</SectionTitle>
        {/* Provisioning is a gated action like the modules are, so it carries a
            status pill in every state rather than only once it has completed. */}
        <Badge variant={isReady ? 'info' : 'neutral'}>
          {isReady ? 'Ready' : 'Locked'}
        </Badge>
      </SectionHeader>
      <SectionText>
        Provisioning is the only way to move a resource from draft to completed,
        and it requires both modules to be complete.
      </SectionText>

      {provisionMutation.isError ? (
        <ErrorBanner
          title="Could not provision this resource"
          message={getErrorMessage(provisionMutation.error)}
        />
      ) : null}

      {missingModules.length > 0 ? (
        <PanelHint>
          Complete {missingModules.join(' and ')} to enable provisioning.
        </PanelHint>
      ) : null}

      <PanelActions>
        {/* Locked while the modules gate it; a plain disabled button while a
            request is in flight, which is a transient state rather than a rule. */}
        <Button
          type="button"
          onClick={handleProvision}
          state={isReady ? undefined : 'locked'}
          disabled={!isReady || provisionMutation.isPending}
        >
          {provisionMutation.isPending ? 'Provisioning…' : 'Provision resource'}
        </Button>
      </PanelActions>
    </Card>
  )
}
