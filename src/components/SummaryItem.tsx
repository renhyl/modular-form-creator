import type { ReactNode } from 'react'
import { Term, Value } from './SummaryList.styles'

interface SummaryItemProps {
  label: string
  value: ReactNode
  /** Renders the value in a muted style for "not provided" placeholders. */
  isEmpty?: boolean
}

/** One label/value pair inside a `SummaryList`. */
export function SummaryItem({ label, value, isEmpty = false }: SummaryItemProps) {
  return (
    <>
      <Term>{label}</Term>
      <Value $isEmpty={isEmpty}>{value}</Value>
    </>
  )
}
