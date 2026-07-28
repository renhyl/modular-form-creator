import type { ReactNode } from 'react'
import {
  EmptyDescription,
  EmptyTitle,
  EmptyWrapper,
  Glyph,
} from './EmptyState.styles'

interface EmptyStateProps {
  title: string
  description: string
  icon?: string
  action?: ReactNode
}

/** Shown when a collection is legitimately empty, as opposed to loading or failed. */
export function EmptyState({
  title,
  description,
  icon = '🗂️',
  action,
}: EmptyStateProps) {
  return (
    <EmptyWrapper>
      <Glyph aria-hidden="true">{icon}</Glyph>
      <EmptyTitle>{title}</EmptyTitle>
      <EmptyDescription>{description}</EmptyDescription>
      {action}
    </EmptyWrapper>
  )
}
