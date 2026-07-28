import type { Meta, StoryObj } from '@storybook/react-vite'
import { Skeleton } from './Skeleton'

const meta: Meta<typeof Skeleton> = {
  title: 'App/Skeleton',
  component: Skeleton,
}

export default meta

type Story = StoryObj<typeof Skeleton>

export const Line: Story = {
  args: { width: '240px' },
}

export const Heading: Story = {
  args: { width: '320px', height: '30px' },
}

export const Pill: Story = {
  args: { width: '100px', height: '32px', radius: '999px' },
}
