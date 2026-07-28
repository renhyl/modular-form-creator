import { ButtonLink } from '../../components/ButtonLink'
import { Card } from '../../design-system'
import { LockedActions, LockedText, LockedTitle } from './ProjectDetailsLocked.styles'

interface ProjectDetailsLockedProps {
  resourceId: string
}

/**
 * Reached by navigating straight to the URL of a draft whose Basic Info is not
 * finished. The backend would reject the update, so the form is not offered.
 */
export function ProjectDetailsLocked({ resourceId }: ProjectDetailsLockedProps) {
  return (
    <Card variant="elevated">
      <LockedTitle>Complete Basic Info first</LockedTitle>
      <LockedText>
        Project Details becomes available once every Basic Info field is filled in.
      </LockedText>
      <LockedActions>
        <ButtonLink to={`/resources/${resourceId}/basic-info`} variant="primary">
          Go to Basic Info
        </ButtonLink>
        <ButtonLink to={`/resources/${resourceId}`}>Back to overview</ButtonLink>
      </LockedActions>
    </Card>
  )
}
