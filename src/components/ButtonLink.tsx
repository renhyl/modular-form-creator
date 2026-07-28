import type { ReactNode } from 'react'
import { StyledButtonLink, type ButtonLinkVariant } from './ButtonLink.styles'

interface ButtonLinkProps {
  to: string
  variant?: ButtonLinkVariant
  fullWidth?: boolean
  children: ReactNode
}

/** Real anchor navigation with button styling, so middle-click still works. */
export function ButtonLink({
  to,
  variant = 'secondary',
  fullWidth = false,
  children,
}: ButtonLinkProps) {
  return (
    <StyledButtonLink to={to} $variant={variant} $fullWidth={fullWidth}>
      {children}
    </StyledButtonLink>
  )
}
