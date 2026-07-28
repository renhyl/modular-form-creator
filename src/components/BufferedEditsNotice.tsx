import { Notice, NoticeText, NoticeTitle } from './BufferedEditsNotice.styles'

/**
 * Completed resources cannot use the module PATCH endpoints, so edits are held
 * in memory until submitted. Saying so up front keeps the delayed persistence
 * from looking like a failed save.
 */
export function BufferedEditsNotice() {
  return (
    <Notice>
      <NoticeTitle>This resource is completed</NoticeTitle>
      <NoticeText>
        Changes are kept in this session and are not saved to the server yet. Use
        “Submit changes” to persist them. Refreshing or closing the page discards
        them.
      </NoticeText>
    </Notice>
  )
}
