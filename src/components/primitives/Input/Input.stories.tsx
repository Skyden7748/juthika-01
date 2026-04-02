import type { Meta, StoryObj } from '@storybook/react'
import { Search, Mail, Eye } from 'lucide-react'
import { Input } from './Input'

const meta: Meta<typeof Input> = {
  title: 'Primitives/Input',
  component: Input,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['default', 'error'] },
    size:    { control: 'select', options: ['sm', 'md', 'lg'] },
  },
}
export default meta

type Story = StoryObj<typeof Input>

export const Default: Story = {
  args: { placeholder: 'Search sarees…', label: 'Search' },
}

export const WithHint: Story = {
  args: {
    label: 'Email',
    placeholder: 'you@example.com',
    hint: "We'll never share your email.",
    type: 'email',
  },
}

export const WithError: Story = {
  args: {
    label: 'Email',
    placeholder: 'you@example.com',
    error: 'Please enter a valid email address.',
    defaultValue: 'not-an-email',
    type: 'email',
  },
}

export const WithLeftIcon: Story = {
  args: {
    placeholder: 'Search products…',
    leftIcon: <Search className="h-4 w-4" />,
  },
}

export const WithRightIcon: Story = {
  args: {
    label: 'Password',
    placeholder: '••••••••',
    type: 'password',
    rightIcon: <Eye className="h-4 w-4" />,
  },
}

export const WithBothIcons: Story = {
  args: {
    label: 'Email address',
    placeholder: 'you@example.com',
    type: 'email',
    leftIcon: <Mail className="h-4 w-4" />,
  },
}

export const Disabled: Story = {
  args: { label: 'Pincode', defaultValue: '781001', disabled: true },
}
