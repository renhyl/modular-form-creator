import type { Meta, StoryObj } from '@storybook/react-vite'
import { ModuleProgress } from './ModuleProgress'

const meta: Meta<typeof ModuleProgress> = {
  title: 'App/ModuleProgress',
  component: ModuleProgress,
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 280 }}>
        <Story />
      </div>
    ),
  ],
}

export default meta

type Story = StoryObj<typeof ModuleProgress>

export const NothingComplete: Story = {
  args: { completedCount: 0 },
}

export const OneComplete: Story = {
  args: { completedCount: 1 },
}

export const BothComplete: Story = {
  args: { completedCount: 2 },
}

/** Table-cell form: the bar plus a `1/2` readout instead of a sentence. */
export const Compact: Story = {
  args: { completedCount: 1, layout: 'compact' },
}

export const CompactComplete: Story = {
  args: { completedCount: 2, layout: 'compact' },
}
