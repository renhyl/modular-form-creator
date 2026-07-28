import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { getErrorMessage } from '../../api/ApiError'
import { BufferedEditsNotice } from '../../components/BufferedEditsNotice'
import { ButtonLink } from '../../components/ButtonLink'
import { ErrorBanner } from '../../components/ErrorBanner'
import {
  FieldGrid,
  FormActions,
  FullWidthField,
  ModuleForm,
  SubmitSlot,
} from '../../components/FormLayout.styles'
import { AppSelect } from '../../components/AppSelect'
import { Button, Card, Input } from '../../design-system'
import { isSameBasicInfo, toBasicInfoFormValues } from '../../domain/moduleValues'
import { PRIORITY_OPTIONS } from '../../domain/options'
import {
  basicInfoSchema,
  type BasicInfoFormValues,
  type BasicInfoValues,
} from '../../domain/resource.schemas'
import type { Resource } from '../../domain/resource.types'
import { useUpdateBasicInfoMutation } from '../../queries/useUpdateBasicInfoMutation'
import { useEditBufferActions } from '../../state/useEditBufferActions'
import { useResourceEditBuffer } from '../../state/useResourceEditBuffer'
import { useToast } from '../../state/useToast'

const PRIORITY_SELECT_OPTIONS = [
  { value: '', label: 'Select a priority' },
  ...PRIORITY_OPTIONS,
]

interface BasicInfoFormProps {
  resource: Resource
  resourceId: string
}

/**
 * The backend rejects partial module payloads, so this form submits all five
 * fields at once. For a completed resource it writes to the edit buffer instead
 * of calling the draft-only PATCH endpoint.
 *
 * Every field declares helper text so the helper slot is always present: the
 * design system renders that slot only when helper or error text exists, so a
 * field without it would change height the moment a validation error appeared.
 */
export function BasicInfoForm({ resource, resourceId }: BasicInfoFormProps) {
  const isCompleted = resource.status === 'completed'
  const navigate = useNavigate()
  const { basicInfoDraft } = useResourceEditBuffer(resourceId)
  const { setBasicInfoDraft, clearDraft } = useEditBufferActions()
  const { showToast } = useToast()
  const updateMutation = useUpdateBasicInfoMutation(resourceId)

  const overviewPath = `/resources/${resourceId}`

  const {
    register,
    handleSubmit,
    formState: { errors, isDirty },
  } = useForm<BasicInfoFormValues, unknown, BasicInfoValues>({
    resolver: zodResolver(basicInfoSchema),
    // `resourceName` is intentionally not registered below: it is immutable, so
    // it rides along from the defaults straight into the submitted values.
    defaultValues: toBasicInfoFormValues(basicInfoDraft ?? resource.basicInfo),
  })

  const onSubmit = handleSubmit((values) => {
    if (isCompleted) {
      if (isSameBasicInfo(values, resource.basicInfo)) {
        clearDraft(resourceId, 'basicInfo')
        showToast('info', 'Basic Info matches the saved version.')
      } else {
        setBasicInfoDraft(resourceId, values)
        showToast('info', 'Basic Info updated in this session. Submit to save it.')
      }
      navigate(overviewPath)
      return
    }

    updateMutation.mutate(values, {
      onSuccess: () => {
        showToast('success', 'Basic Info saved.')
        navigate(overviewPath)
      },
    })
  })

  return (
    <Card variant="elevated">
      <ModuleForm onSubmit={onSubmit} noValidate>
        {isCompleted ? <BufferedEditsNotice /> : null}

        {updateMutation.isError ? (
          <ErrorBanner
            title="Could not save Basic Info"
            message={getErrorMessage(updateMutation.error)}
          />
        ) : null}

        <FieldGrid>
          <FullWidthField>
            <Input
              label="Resource name"
              state="locked"
              value={resource.basicInfo.resourceName}
              readOnly
              helperText="Fixed when the resource is created and cannot be changed."
            />
          </FullWidthField>

          <Input
            label="Owner"
            placeholder="Jane Doe"
            error={errors.owner?.message}
            helperText="Letters and spaces only."
            {...register('owner')}
          />

          <Input
            label="Email"
            type="email"
            placeholder="jane@example.com"
            error={errors.email?.message}
            helperText="Contact address for the owner."
            {...register('email')}
          />

          <AppSelect
            label="Priority"
            options={PRIORITY_SELECT_OPTIONS}
            error={errors.priority?.message}
            helperText="How urgent this resource is."
            {...register('priority')}
          />

          <FullWidthField>
            <Input
              label="Description"
              multiline
              rows={4}
              placeholder="What is this resource for?"
              error={errors.description?.message}
              helperText="Up to 1000 characters."
              {...register('description')}
            />
          </FullWidthField>
        </FieldGrid>

        <FormActions>
          <ButtonLink to={overviewPath} variant="ghost">
            Back to overview
          </ButtonLink>
          <SubmitSlot>
            <Button
              type="submit"
              fullWidth
              // Nothing to send until something changes: this also stops the
              // button being clicked repeatedly to re-send identical data.
              disabled={!isDirty || updateMutation.isPending}
            >
              {updateMutation.isPending
                ? 'Saving…'
                : isCompleted
                  ? 'Apply changes'
                  : 'Save Basic Info'}
            </Button>
          </SubmitSlot>
        </FormActions>
      </ModuleForm>
    </Card>
  )
}
