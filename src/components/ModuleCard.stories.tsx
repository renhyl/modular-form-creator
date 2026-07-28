import type { Meta, StoryObj } from '@storybook/react-vite'
import { MemoryRouter } from 'react-router-dom'
import { ModuleCard } from './ModuleCard'

const meta: Meta<typeof ModuleCard> = {
  title: 'App/ModuleCard',
  component: ModuleCard,
  decorators: [
    (Story) => (
      <MemoryRouter>
        <div style={{ maxWidth: 420 }}>
          <Story />
        </div>
      </MemoryRouter>
    ),
  ],
  args: {
    title: 'Project Details',
    description: 'Project name, budget, category and team members.',
    to: '/resources/1/project-details',
    actionLabel: 'Fill in Project Details',
    isComplete: false,
    isLocked: false,
  },
}

export default meta

type Story = StoryObj<typeof ModuleCard>

export const Incomplete: Story = {}

export const Complete: Story = {
  args: { isComplete: true, actionLabel: 'Edit Project Details' },
}

/** Draft resources cannot open Project Details until Basic Info is complete. */
export const Locked: Story = {
  args: {
    isLocked: true,
    lockedHint:
      'Complete Basic Info first — the backend rejects Project Details updates until then.',
  },
}

/** A completed resource with edits still held in the session buffer. */
export const WithUnsavedChanges: Story = {
  args: {
    isComplete: true,
    actionLabel: 'Edit Project Details',
    hasUnsavedChanges: true,
  },
}
