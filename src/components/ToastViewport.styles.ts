import styled, { css, keyframes } from 'styled-components'
import type { ToastTone } from '../state/toast.types'

const slideIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`

const toneStyles: Record<ToastTone, ReturnType<typeof css>> = {
  success: css`
    border-left-color: ${({ theme }) => theme.colors.success};
  `,
  error: css`
    border-left-color: ${({ theme }) => theme.colors.warning};
  `,
  info: css`
    border-left-color: ${({ theme }) => theme.colors.info};
  `,
}

export const Viewport = styled.div`
  position: fixed;
  right: ${({ theme }) => theme.spacing.lg};
  bottom: ${({ theme }) => theme.spacing.lg};
  z-index: 40;
  display: grid;
  gap: ${({ theme }) => theme.spacing.sm};
  width: min(360px, calc(100vw - ${({ theme }) => theme.spacing.xl}));
  pointer-events: none;
`

export const ToastCard = styled.div<{ $tone: ToastTone }>`
  pointer-events: auto;
  display: flex;
  align-items: flex-start;
  gap: ${({ theme }) => theme.spacing.md};
  padding: ${({ theme }) => theme.spacing.md};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-left-width: 4px;
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme }) => theme.colors.surface};
  box-shadow: ${({ theme }) => theme.shadows.raised};
  color: ${({ theme }) => theme.colors.ink};
  font-size: 0.92rem;
  animation: ${slideIn} 0.18s ease-out;

  ${({ $tone }) => toneStyles[$tone]}
`

export const Message = styled.p`
  margin: 0;
  flex: 1;
`
