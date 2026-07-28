import type { Meta, StoryObj } from '@storybook/react-vite'
import { MemoryRouter } from 'react-router-dom'
import { ButtonLink } from './ButtonLink'

const meta: Meta<typeof ButtonLink> = {
  title: 'App/ButtonLink',
  component: ButtonLink,
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
  args: {
    to: '/resources',
    children: 'Back to resources',
  },
}

export default meta

type Story = StoryObj<typeof ButtonLink>

export const Secondary: Story = {}

export const Primary: Story = {
  args: { variant: 'primary', children: 'Go to Basic Info' },
}

export const Ghost: Story = {
  args: { variant: 'ghost' },
}

export const FullWidth: Story = {
  args: { fullWidth: true },
}
