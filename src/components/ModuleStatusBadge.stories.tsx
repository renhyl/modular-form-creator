import type { Meta, StoryObj } from '@storybook/react-vite'
import { ModuleStatusBadge } from './ModuleStatusBadge'

const meta: Meta<typeof ModuleStatusBadge> = {
  title: 'App/ModuleStatusBadge',
  component: ModuleStatusBadge,
}

export default meta

type Story = StoryObj<typeof ModuleStatusBadge>

export const Incomplete: Story = {
  args: { isComplete: false },
}

export const Complete: Story = {
  args: { isComplete: true },
}

/** A draft's Project Details before Basic Info is finished. */
export const Locked: Story = {
  args: { isComplete: false, isLocked: true },
}
