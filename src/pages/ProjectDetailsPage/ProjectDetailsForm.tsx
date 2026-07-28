import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, useForm } from 'react-hook-form'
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
import { Button, Card, CheckboxGroup, Input } from '../../design-system'
import {
  isSameProjectDetails,
  toProjectDetailsFormValues,
} from '../../domain/moduleValues'
import { PROJECT_CATEGORY_OPTIONS, TEAM_MEMBER_OPTIONS } from '../../domain/options'
import {
  projectDetailsSchema,
  type ProjectDetailsFormValues,
  type ProjectDetailsValues,
} from '../../domain/resource.schemas'
import type { Resource, TeamMember } from '../../domain/resource.types'
import { useUpdateProjectDetailsMutation } from '../../queries/useUpdateProjectDetailsMutation'
import { useEditBufferActions } from '../../state/useEditBufferActions'
import { useResourceEditBuffer } from '../../state/useResourceEditBuffer'
import { useToast } from '../../state/useToast'

const CATEGORY_SELECT_OPTIONS = [
  { value: '', label: 'Select a category' },
  ...PROJECT_CATEGORY_OPTIONS,
]

interface ProjectDetailsFormProps {
  resource: Resource
  resourceId: string
}

export function ProjectDetailsForm({
  resource,
  resourceId,
}: ProjectDetailsFormProps) {
  const isCompleted = resource.status === 'completed'
  const navigate = useNavigate()
  const { projectDetailsDraft } = useResourceEditBuffer(resourceId)
  const { setProjectDetailsDraft, clearDraft } = useEditBufferActions()
  const { showToast } = useToast()
  const updateMutation = useUpdateProjectDetailsMutation(resourceId)

  const overviewPath = `/resources/${resourceId}`

  const {
    control,
    register,
    handleSubmit,
    formState: { errors, isDirty },
  } = useForm<ProjectDetailsFormValues, unknown, ProjectDetailsValues>({
    resolver: zodResolver(projectDetailsSchema),
    defaultValues: toProjectDetailsFormValues(
      projectDetailsDraft ?? resource.projectDetails,
    ),
  })

  const onSubmit = handleSubmit((values) => {
    if (isCompleted) {
      if (isSameProjectDetails(values, resource.projectDetails)) {
        clearDraft(resourceId, 'projectDetails')
        showToast('info', 'Project Details matches the saved version.')
      } else {
        setProjectDetailsDraft(resourceId, values)
        showToast('info', 'Project Details updated in this session. Submit to save it.')
      }
      navigate(overviewPath)
      return
    }

    updateMutation.mutate(values, {
      onSuccess: () => {
        showToast('success', 'Project Details saved.')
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
            title="Could not save Project Details"
            message={getErrorMessage(updateMutation.error)}
          />
        ) : null}

        <FieldGrid>
          <Input
            label="Project name"
            placeholder="Onboarding revamp"
            error={errors.projectName?.message}
            helperText="Letters, numbers, spaces and hyphens."
            {...register('projectName')}
          />

          <Input
            label="Budget"
            inputMode="numeric"
            placeholder="50000"
            error={errors.budget?.message}
            helperText="Whole numbers only."
            tooltip="Digits only — no decimals, thousands separators or currency symbols."
            {...register('budget')}
          />

          <AppSelect
            label="Category"
            options={CATEGORY_SELECT_OPTIONS}
            error={errors.category?.message}
            helperText="How this project is delivered."
            {...register('category')}
          />

          <FullWidthField>
            <Controller
              control={control}
              name="options"
              render={({ field, fieldState }) => (
                <CheckboxGroup
                  label="Team members"
                  tooltip="The role list is predefined and cannot be extended."
                  options={TEAM_MEMBER_OPTIONS}
                  value={field.value ?? []}
                  onChange={(next) => field.onChange(next as TeamMember[])}
                  error={fieldState.error?.message}
                  helper="Select at least one team member."
                />
              )}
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
              disabled={!isDirty || updateMutation.isPending}
            >
              {updateMutation.isPending
                ? 'Saving…'
                : isCompleted
                  ? 'Apply changes'
                  : 'Save Project Details'}
            </Button>
          </SubmitSlot>
        </FormActions>
      </ModuleForm>
    </Card>
  )
}
