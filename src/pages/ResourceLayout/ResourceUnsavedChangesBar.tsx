import { getErrorMessage } from '../../api/ApiError'
import { UnsavedChangesBar } from '../../components/UnsavedChangesBar'
import {
  buildResourcePayload,
  resolveBasicInfo,
  resolveProjectDetails,
} from '../../domain/moduleValues'
import type { Resource } from '../../domain/resource.types'
import { useReplaceResourceMutation } from '../../queries/useReplaceResourceMutation'
import { useEditBufferActions } from '../../state/useEditBufferActions'
import { useResourceEditBuffer } from '../../state/useResourceEditBuffer'
import { useToast } from '../../state/useToast'

interface ResourceUnsavedChangesBarProps {
  resource: Resource
  resourceId: string
}

/**
 * Commits a completed resource's buffered edits. Rendered by the layout rather
 * than by a single page, so the changes can be submitted from wherever the user
 * finished editing them.
 */
export function ResourceUnsavedChangesBar({
  resource,
  resourceId,
}: ResourceUnsavedChangesBarProps) {
  const { basicInfoDraft, projectDetailsDraft, hasBufferedChanges } =
    useResourceEditBuffer(resourceId)
  const { clearBuffer } = useEditBufferActions()
  const { showToast } = useToast()
  const replaceMutation = useReplaceResourceMutation(resourceId)

  if (!hasBufferedChanges) {
    return null
  }

  const handleSubmit = () => {
    const payload = buildResourcePayload(
      resolveBasicInfo(resource, basicInfoDraft),
      resolveProjectDetails(resource, projectDetailsDraft),
    )

    replaceMutation.mutate(payload, {
      onSuccess: () => {
        clearBuffer(resourceId)
        showToast('success', 'Changes saved.')
      },
    })
  }

  const handleDiscard = () => {
    replaceMutation.reset()
    clearBuffer(resourceId)
    showToast('info', 'Unsaved changes discarded.')
  }

  return (
    <UnsavedChangesBar
      isPending={replaceMutation.isPending}
      errorMessage={
        replaceMutation.isError ? getErrorMessage(replaceMutation.error) : undefined
      }
      onSubmit={handleSubmit}
      onDiscard={handleDiscard}
    />
  )
}
