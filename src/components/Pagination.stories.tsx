import type { Meta, StoryObj } from '@storybook/react-vite'
import { Pagination } from './Pagination'

const meta: Meta<typeof Pagination> = {
  title: 'App/Pagination',
  component: Pagination,
  args: {
    page: 1,
    pageSize: 10,
    totalItems: 42,
    totalPages: 5,
    onPageChange: () => {},
  },
}

export default meta

type Story = StoryObj<typeof Pagination>

export const FirstPage: Story = {}

export const MiddlePage: Story = {
  args: { page: 3 },
}

export const LastPage: Story = {
  args: { page: 5 },
}

export const SinglePage: Story = {
  args: { totalItems: 4, totalPages: 1 },
}
