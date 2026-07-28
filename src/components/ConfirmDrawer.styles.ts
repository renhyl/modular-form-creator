import styled from 'styled-components'

export const ConfirmBody = styled.div`
  display: grid;
  gap: ${({ theme }) => theme.spacing.lg};
`

export const ConfirmText = styled.div`
  color: ${({ theme }) => theme.colors.ink};
  font-size: 0.95rem;
  line-height: 1.5;
  overflow-wrap: anywhere;
`

export const ConfirmActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: ${({ theme }) => theme.spacing.sm};
`
