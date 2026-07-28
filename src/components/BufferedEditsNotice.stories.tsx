import type { Meta, StoryObj } from '@storybook/react-vite'
import { BufferedEditsNotice } from './BufferedEditsNotice'

const meta: Meta<typeof BufferedEditsNotice> = {
  title: 'App/BufferedEditsNotice',
  component: BufferedEditsNotice,
}

export default meta

type Story = StoryObj<typeof BufferedEditsNotice>

/** Shown at the top of both module forms once a resource is completed. */
export const Default: Story = {}
