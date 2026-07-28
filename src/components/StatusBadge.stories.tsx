import type { Meta, StoryObj } from '@storybook/react-vite'
import { StatusBadge } from './StatusBadge'

const meta: Meta<typeof StatusBadge> = {
  title: 'App/StatusBadge',
  component: StatusBadge,
}

export default meta

type Story = StoryObj<typeof StatusBadge>

export const Draft: Story = {
  args: { status: 'draft' },
}

export const Completed: Story = {
  args: { status: 'completed' },
}
