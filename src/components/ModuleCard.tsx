import { Badge, Button, Card } from '../design-system'
import { ButtonLink } from './ButtonLink'
import { ModuleStatusBadge } from './ModuleStatusBadge'
import {
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  LockedHint,
} from './ModuleCard.styles'

interface ModuleCardProps {
  title: string
  description: string
  to: string
  actionLabel: string
  isComplete: boolean
  isLocked: boolean
  /** Explains why the module is unavailable, shown only while locked. */
  lockedHint?: string
  hasUnsavedChanges?: boolean
}

/** One module's progress and entry point on the resource overview. */
export function ModuleCard({
  title,
  description,
  to,
  actionLabel,
  isComplete,
  isLocked,
  lockedHint,
  hasUnsavedChanges = false,
}: ModuleCardProps) {
  const actionVariant = isComplete ? 'secondary' : 'primary'

  return (
    <Card variant="elevated">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {hasUnsavedChanges ? <Badge variant="warning">Unsaved</Badge> : null}
        <ModuleStatusBadge isComplete={isComplete} isLocked={isLocked} />
      </CardHeader>
      <CardDescription>{description}</CardDescription>
      {isLocked && lockedHint ? <LockedHint>{lockedHint}</LockedHint> : null}
      <CardFooter>
        {/* `state="locked"` rather than plain `disabled`: this action is gated by
            a business rule the user satisfies elsewhere, which is exactly what
            the design system's locked state expresses. A merely-disabled control
            means "nothing to do right now" and stays visually distinct.
            The variant tracks emphasis and does not change when the action
            unlocks, so the button never recolours on becoming available. */}
        {isLocked ? (
          <Button type="button" variant={actionVariant} state="locked">
            {actionLabel}
          </Button>
        ) : (
          <ButtonLink to={to} variant={actionVariant}>
            {actionLabel}
          </ButtonLink>
        )}
      </CardFooter>
    </Card>
  )
}
