import type { Meta, StoryObj } from '@storybook/react-vite'
import { DangerButton } from './DangerButton'

const meta: Meta<typeof DangerButton> = {
  title: 'App/DangerButton',
  component: DangerButton,
  args: {
    children: 'Delete',
    type: 'button',
  },
}

export default meta

type Story = StoryObj<typeof DangerButton>

export const Default: Story = {}

export const Disabled: Story = {
  args: { disabled: true },
}

export const LongLabel: Story = {
  args: { children: 'Delete resource' },
}
