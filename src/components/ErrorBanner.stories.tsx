import type { Meta, StoryObj } from '@storybook/react-vite'
import { ErrorBanner } from './ErrorBanner'

const meta: Meta<typeof ErrorBanner> = {
  title: 'App/ErrorBanner',
  component: ErrorBanner,
  args: {
    message: 'Provisioning is allowed only after Basic Info and Project Details are completed.',
  },
}

export default meta

type Story = StoryObj<typeof ErrorBanner>

export const Default: Story = {}

export const WithTitle: Story = {
  args: { title: 'Could not provision this resource' },
}

/** Failed loads offer a retry; rejected submissions do not. */
export const WithRetry: Story = {
  args: {
    title: 'Could not load resources',
    message: 'Failed to fetch',
    onRetry: () => {},
  },
}
