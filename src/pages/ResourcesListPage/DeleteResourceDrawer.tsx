import { getErrorMessage } from '../../api/ApiError'
import { ConfirmDrawer } from '../../components/ConfirmDrawer'
import type { Resource } from '../../domain/resource.types'
import { useDeleteResourceMutation } from '../../queries/useDeleteResourceMutation'
import { useToast } from '../../state/useToast'

interface DeleteResourceDrawerProps {
  resource: Resource | null
  onClose(): void
}

export function DeleteResourceDrawer({
  resource,
  onClose,
}: DeleteResourceDrawerProps) {
  const { showToast } = useToast()
  const deleteMutation = useDeleteResourceMutation()

  const handleConfirm = () => {
    if (!resource) {
      return
    }

    deleteMutation.mutate(resource.resourceId, {
      onSuccess: () => {
        showToast('success', `“${resource.name}” deleted.`)
        onClose()
      },
    })
  }

  const handleClose = () => {
    deleteMutation.reset()
    onClose()
  }

  return (
    <ConfirmDrawer
      isOpen={resource !== null}
      title="Delete resource"
      description={
        <>
          Delete <strong>{resource?.name}</strong>? This permanently removes the
          resource and both of its modules.
        </>
      }
      confirmLabel="Delete resource"
      isPending={deleteMutation.isPending}
      errorMessage={
        deleteMutation.isError ? getErrorMessage(deleteMutation.error) : undefined
      }
      onConfirm={handleConfirm}
      onClose={handleClose}
    />
  )
}
