import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { getErrorMessage } from '../../api/ApiError'
import { Button, Drawer, Input } from '../../design-system'
import {
  createResourceSchema,
  type CreateResourceValues,
} from '../../domain/resource.schemas'
import { useCreateResourceMutation } from '../../queries/useCreateResourceMutation'
import { useToast } from '../../state/useToast'
import { DrawerForm, FormActions } from './CreateResourceDrawer.styles'

interface CreateResourceDrawerProps {
  isOpen: boolean
  onClose(): void
}

/**
 * Creation only takes a name — every other field belongs to a module. The name
 * is immutable afterwards, which the hint makes explicit before submitting.
 */
export function CreateResourceDrawer({ isOpen, onClose }: CreateResourceDrawerProps) {
  const navigate = useNavigate()
  const { showToast } = useToast()
  const createMutation = useCreateResourceMutation()

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<CreateResourceValues>({
    resolver: zodResolver(createResourceSchema),
    defaultValues: { resourceName: '' },
  })

  const onSubmit = handleSubmit(async (values) => {
    try {
      const resource = await createMutation.mutateAsync(values)
      showToast('success', `“${resource.name}” created.`)
      onClose()
      navigate(`/resources/${resource.resourceId}`)
    } catch (error) {
      // Uniqueness is only knowable server-side, so the rejection is surfaced
      // on the field that caused it rather than as a detached banner.
      setError('resourceName', { message: getErrorMessage(error) })
    }
  })

  return (
    <Drawer title="New resource" isOpen={isOpen} onClose={onClose}>
      {isOpen ? (
        <DrawerForm onSubmit={onSubmit} noValidate>
          {/* Immutability stays in the always-visible helper text; the tooltip
              carries the supplementary rules, including uniqueness, which the
              backend only reports after a rejected submit. */}
          <Input
            label="Resource name"
            autoFocus
            error={errors.resourceName?.message}
            helperText="Letters, numbers, spaces and hyphens. Cannot be changed after creation."
            tooltip="Must be unique across all resources, and at most 255 characters."
            {...register('resourceName')}
          />
          <FormActions>
            <Button
              type="button"
              variant="secondary"
              onClick={onClose}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Creating…' : 'Create resource'}
            </Button>
          </FormActions>
        </DrawerForm>
      ) : null}
    </Drawer>
  )
}
