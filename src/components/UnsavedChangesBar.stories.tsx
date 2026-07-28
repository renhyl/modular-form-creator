import type { Meta, StoryObj } from '@storybook/react-vite'
import { UnsavedChangesBar } from './UnsavedChangesBar'

const meta: Meta<typeof UnsavedChangesBar> = {
  title: 'App/UnsavedChangesBar',
  component: UnsavedChangesBar,
  args: {
    isPending: false,
    onSubmit: () => {},
    onDiscard: () => {},
  },
}

export default meta

type Story = StoryObj<typeof UnsavedChangesBar>

export const Default: Story = {}

export const Submitting: Story = {
  args: { isPending: true },
}

export const WithServerError: Story = {
  args: {
    errorMessage: 'PUT /api/resources/{id} is allowed only for completed resources.',
  },
}
