import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '../design-system'
import { EmptyState } from './EmptyState'

const meta: Meta<typeof EmptyState> = {
  title: 'App/EmptyState',
  component: EmptyState,
}

export default meta

type Story = StoryObj<typeof EmptyState>

export const NoResources: Story = {
  args: {
    title: 'No resources yet',
    description: 'Create your first resource to start the module workflow.',
    action: <Button type="button">New resource</Button>,
  },
}

/** Filtered empty state deliberately omits the create action. */
export const NoMatches: Story = {
  args: {
    title: 'No matching resources',
    description: 'Try a different search term or clear the status filter.',
  },
}

export const NotFound: Story = {
  args: {
    icon: '🔍',
    title: 'Resource not found',
    description: 'This resource does not exist, or it may have been deleted.',
  },
}
