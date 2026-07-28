import type { Meta, StoryObj } from '@storybook/react-vite'
import { ConfirmDrawer } from './ConfirmDrawer'

const meta: Meta<typeof ConfirmDrawer> = {
  title: 'App/ConfirmDrawer',
  component: ConfirmDrawer,
  args: {
    isOpen: true,
    title: 'Delete resource',
    description: 'Delete Alpha Resource? This permanently removes the resource and both of its modules.',
    confirmLabel: 'Delete resource',
    onConfirm: () => {},
    onClose: () => {},
  },
}

export default meta

type Story = StoryObj<typeof ConfirmDrawer>

export const Open: Story = {}

export const Pending: Story = {
  args: { isPending: true },
}

export const WithError: Story = {
  args: { errorMessage: 'Resource not found' },
}

/** Children are unmounted while closed so nothing behind the overlay is tabbable. */
export const Closed: Story = {
  args: { isOpen: false },
}
