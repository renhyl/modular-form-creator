import { Button } from '../design-system'
import { Banner, BannerMessage, BannerTitle } from './ErrorBanner.styles'

interface ErrorBannerProps {
  title?: string
  message: string
  onRetry?(): void
}

/** Inline error surface used for failed loads and rejected submissions. */
export function ErrorBanner({
  title = 'Something went wrong',
  message,
  onRetry,
}: ErrorBannerProps) {
  return (
    <Banner role="alert">
      <div>
        <BannerTitle>{title}</BannerTitle>
        <BannerMessage>{message}</BannerMessage>
      </div>
      {onRetry ? (
        <Button type="button" variant="secondary" size="small" onClick={onRetry}>
          Try again
        </Button>
      ) : null}
    </Banner>
  )
}
