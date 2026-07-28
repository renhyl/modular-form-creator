import { Badge, type BadgeVariant } from '../design-system'
import type { ResourceStatus } from '../domain/resource.types'

interface StatusBadgeProps {
  status: ResourceStatus
}

/**
 * Draft is `info`, not `warning`: it is a normal stage of the workflow, not a
 * caution. The warning tone is reserved for things the user should hesitate over
 * — destructive actions, errors, and unsaved edits — so it has to mean one thing.
 * `info` also matches the "Incomplete" module badge, which is the same idea.
 */
const STATUS_META: Record<ResourceStatus, { label: string; variant: BadgeVariant }> = {
  draft: { label: 'Draft', variant: 'info' },
  completed: { label: 'Completed', variant: 'success' },
}

/** Resource lifecycle status. */
export function StatusBadge({ status }: StatusBadgeProps) {
  const { label, variant } = STATUS_META[status]

  return <Badge variant={variant}>{label}</Badge>
}
