import type { ReactNode } from 'react'
import { List } from './SummaryList.styles'

interface SummaryListProps {
  children: ReactNode
}

/** Description list wrapper for read-only module summaries. */
export function SummaryList({ children }: SummaryListProps) {
  return <List>{children}</List>
}
