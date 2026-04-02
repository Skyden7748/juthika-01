import type { Meta, StoryObj } from '@storybook/react'
import { Badge } from './Badge'

const meta: Meta<typeof Badge> = {
  title: 'Primitives/Badge',
  component: Badge,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'secondary', 'outline', 'success', 'warning', 'error'],
    },
    size: { control: 'select', options: ['sm', 'md'] },
  },
}
export default meta

type Story = StoryObj<typeof Badge>

export const Default: Story   = { args: { children: 'New Arrival', variant: 'default' } }
export const Secondary: Story = { args: { children: 'Handwoven', variant: 'secondary' } }
export const Outline: Story   = { args: { children: 'Assam Silk', variant: 'outline' } }
export const Success: Story   = { args: { children: 'In Stock', variant: 'success' } }
export const Warning: Story   = { args: { children: 'Low Stock', variant: 'warning' } }
export const Error: Story     = { args: { children: 'Out of Stock', variant: 'error' } }

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2 p-4">
      <Badge variant="default">New Arrival</Badge>
      <Badge variant="secondary">Handwoven</Badge>
      <Badge variant="outline">Assam Silk</Badge>
      <Badge variant="success">In Stock</Badge>
      <Badge variant="warning">Low Stock</Badge>
      <Badge variant="error">Out of Stock</Badge>
    </div>
  ),
}
