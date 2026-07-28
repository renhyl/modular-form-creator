import type { Meta, StoryObj } from '@storybook/react-vite'
import { ToastViewport } from './ToastViewport'

const meta: Meta<typeof ToastViewport> = {
  title: 'App/ToastViewport',
  component: ToastViewport,
  args: {
    onDismiss: () => {},
  },
}

export default meta

type Story = StoryObj<typeof ToastViewport>

export const AllTones: Story = {
  args: {
    toasts: [
      { id: '1', tone: 'success', message: 'Resource provisioned and marked as completed.' },
      { id: '2', tone: 'info', message: 'Basic Info updated in this session. Submit to save it.' },
      { id: '3', tone: 'error', message: 'Completed resource cannot be reprovisioned.' },
    ],
  },
}

export const Single: Story = {
  args: {
    toasts: [{ id: '1', tone: 'success', message: 'Changes saved.' }],
  },
}

export const Empty: Story = {
  args: { toasts: [] },
}
