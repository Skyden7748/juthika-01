import type { Meta, StoryObj } from '@storybook/react'
import { ShoppingBag, ArrowRight } from 'lucide-react'
import { Button } from './Button'

const meta: Meta<typeof Button> = {
  title: 'Primitives/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'outline', 'ghost', 'destructive'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg', 'icon'],
    },
    isLoading: { control: 'boolean' },
    disabled:  { control: 'boolean' },
  },
}
export default meta

type Story = StoryObj<typeof Button>

export const Primary: Story = {
  args: { children: 'Unfold', variant: 'primary', size: 'md' },
}

export const Secondary: Story = {
  args: { children: 'Browse Collection', variant: 'secondary', size: 'md' },
}

export const Outline: Story = {
  args: { children: 'Add to Wishlist', variant: 'outline', size: 'md' },
}

export const Ghost: Story = {
  args: { children: 'View Details', variant: 'ghost', size: 'md' },
}

export const Large: Story = {
  args: { children: 'Shop Now', variant: 'primary', size: 'lg' },
}

export const Small: Story = {
  args: { children: 'Filter', variant: 'secondary', size: 'sm' },
}

export const WithLeftIcon: Story = {
  args: {
    children: 'Add to Cart',
    variant: 'primary',
    leftIcon: <ShoppingBag className="h-4 w-4" />,
  },
}

export const WithRightIcon: Story = {
  args: {
    children: 'Continue',
    variant: 'outline',
    rightIcon: <ArrowRight className="h-4 w-4" />,
  },
}

export const Loading: Story = {
  args: { children: 'Processing…', variant: 'primary', isLoading: true },
}

export const Disabled: Story = {
  args: { children: 'Out of Stock', variant: 'primary', disabled: true },
}

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3 p-4">
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="destructive">Destructive</Button>
    </div>
  ),
}
