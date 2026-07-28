import { Badge } from '../design-system'

interface ModuleStatusBadgeProps {
  isComplete: boolean
  isLocked?: boolean
}

/** Per-module progress, distinguishing "not filled in yet" from "not available yet". */
export function ModuleStatusBadge({
  isComplete,
  isLocked = false,
}: ModuleStatusBadgeProps) {
  if (isLocked) {
    return <Badge variant="neutral">Locked</Badge>
  }

  return isComplete ? (
    <Badge variant="success">Complete</Badge>
  ) : (
    <Badge variant="info">Incomplete</Badge>
  )
}
