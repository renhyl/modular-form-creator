import styled from 'styled-components'

export const ModuleForm = styled.form`
  display: grid;
  gap: ${({ theme }) => theme.spacing.lg};
`

/**
 * `align-items: start` keeps every field anchored to the top of its row. Without
 * it the grid stretches each field to the tallest one and the extra height is
 * distributed inside the shorter fields, pushing their inputs out of line.
 */
export const FieldGrid = styled.div`
  display: grid;
  gap: ${({ theme }) => theme.spacing.md};
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  align-items: start;
`

/** Fields that need the full width regardless of the grid, such as textareas. */
export const FullWidthField = styled.div`
  grid-column: 1 / -1;
`

/**
 * Navigation is pinned left and the primary action right, so a change in the
 * submit label cannot move the link.
 */
export const FormActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.md};
`

/**
 * Reserves a stable width for the primary action so swapping the label for
 * "Saving…" does not resize the button or reflow the row.
 */
export const SubmitSlot = styled.div`
  display: flex;
  justify-content: flex-end;
  min-width: 14rem;
`
