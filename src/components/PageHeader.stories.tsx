import type { Meta, StoryObj } from '@storybook/react-vite'
import { MemoryRouter } from 'react-router-dom'
import { Button } from '../design-system'
import { PageHeader } from './PageHeader'
import { StatusBadge } from './StatusBadge'

const meta: Meta<typeof PageHeader> = {
  title: 'App/PageHeader',
  component: PageHeader,
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
  args: {
    title: 'Resources',
  },
}

export default meta

type Story = StoryObj<typeof PageHeader>

export const ListHeader: Story = {
  args: {
    description:
      'Create resources, track module progress, and complete them through provisioning.',
    actions: <Button type="button">New resource</Button>,
  },
}

export const ResourceHeader: Story = {
  args: {
    title: 'Alpha Resource',
    backTo: '/resources',
    backLabel: 'Back to resources',
    meta: <StatusBadge status="draft" />,
  },
}

export const LongName: Story = {
  args: {
    title: 'A deliberately long resource name that has to wrap without breaking layout',
    backTo: '/resources',
    meta: <StatusBadge status="completed" />,
  },
}
