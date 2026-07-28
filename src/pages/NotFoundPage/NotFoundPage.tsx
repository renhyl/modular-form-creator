import { ButtonLink } from '../../components/ButtonLink'
import { EmptyState } from '../../components/EmptyState'

export function NotFoundPage() {
  return (
    <EmptyState
      icon="🧭"
      title="Page not found"
      description="The page you are looking for does not exist or has been moved."
      action={
        <ButtonLink to="/resources" variant="primary">
          Go to resources
        </ButtonLink>
      }
    />
  )
}
