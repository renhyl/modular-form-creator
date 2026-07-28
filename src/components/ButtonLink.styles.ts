import { Link } from 'react-router-dom'
import styled, { css } from 'styled-components'

export type ButtonLinkVariant = 'primary' | 'secondary' | 'ghost'

const variantStyles: Record<ButtonLinkVariant, ReturnType<typeof css>> = {
  primary: css`
    background: ${({ theme }) => theme.colors.primary};
    color: #fff;
    border: 1px solid transparent;

    &:hover {
      background: ${({ theme }) => theme.colors.primaryStrong};
    }
  `,
  secondary: css`
    background: ${({ theme }) => theme.colors.surfaceAlt};
    color: ${({ theme }) => theme.colors.inkStrong};
    border: 1px solid ${({ theme }) => theme.colors.border};

    &:hover {
      border-color: ${({ theme }) => theme.colors.primary};
      color: ${({ theme }) => theme.colors.primaryStrong};
    }
  `,
  ghost: css`
    background: transparent;
    color: ${({ theme }) => theme.colors.primaryStrong};
    border: 1px solid transparent;

    &:hover {
      border-color: ${({ theme }) => theme.colors.primary};
      background: rgba(31, 122, 140, 0.08);
    }
  `,
}

/**
 * Navigation styled to match the design-system button. The design system has no
 * link variant and must not be modified, so the tokens are mirrored here rather
 * than turning real navigation into an `onClick` handler.
 */
export const StyledButtonLink = styled(Link)<{
  $variant: ButtonLinkVariant
  $fullWidth: boolean
}>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing.sm};
  padding: 10px 18px;
  border-radius: ${({ theme }) => theme.radii.pill};
  font-family: ${({ theme }) => theme.typography.body};
  font-size: 0.95rem;
  font-weight: 600;
  text-decoration: none;
  transition:
    background 0.2s ease,
    border-color 0.2s ease,
    color 0.2s ease;
  width: ${({ $fullWidth }) => ($fullWidth ? '100%' : 'auto')};

  ${({ $variant }) => variantStyles[$variant]}
`
