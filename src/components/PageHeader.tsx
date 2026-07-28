import type { ReactNode } from 'react'
import {
  Actions,
  BackLink,
  Description,
  Header,
  Title,
  TitleGroup,
  TitleRow,
} from './PageHeader.styles'

interface PageHeaderProps {
  title: string
  description?: string
  backTo?: string
  backLabel?: string
  /** Status badges or other inline metadata rendered next to the title. */
  meta?: ReactNode
  actions?: ReactNode
}

/** Consistent page title block with optional back navigation and actions. */
export function PageHeader({
  title,
  description,
  backTo,
  backLabel = 'Back',
  meta,
  actions,
}: PageHeaderProps) {
  return (
    <Header>
      {backTo ? (
        <BackLink to={backTo}>
          <span aria-hidden="true">←</span>
          {backLabel}
        </BackLink>
      ) : null}
      <TitleRow>
        <TitleGroup>
          <Title>{title}</Title>
          {meta}
        </TitleGroup>
        {actions ? <Actions>{actions}</Actions> : null}
      </TitleRow>
      {description ? <Description>{description}</Description> : null}
    </Header>
  )
}
