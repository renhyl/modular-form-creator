import type { Meta, StoryObj } from '@storybook/react-vite'
import { EMPTY_VALUE_LABEL } from '../domain/options'
import { StatusBadge } from './StatusBadge'
import { SummaryItem } from './SummaryItem'
import { SummaryList } from './SummaryList'

const meta: Meta<typeof SummaryList> = {
  title: 'App/SummaryList',
  component: SummaryList,
}

export default meta

type Story = StoryObj<typeof SummaryList>

export const Populated: Story = {
  args: {
    children: (
      <>
        <SummaryItem label="Status" value={<StatusBadge status="completed" />} />
        <SummaryItem label="Owner" value="Ann Lee" />
        <SummaryItem label="Email" value="ann@example.com" />
        <SummaryItem label="Priority" value="High" />
      </>
    ),
  },
}

/** Empty module fields read as "not provided" rather than as blank rows. */
export const WithMissingValues: Story = {
  args: {
    children: (
      <>
        <SummaryItem label="Owner" value={EMPTY_VALUE_LABEL} isEmpty />
        <SummaryItem label="Email" value={EMPTY_VALUE_LABEL} isEmpty />
        <SummaryItem label="Priority" value={EMPTY_VALUE_LABEL} isEmpty />
      </>
    ),
  },
}
