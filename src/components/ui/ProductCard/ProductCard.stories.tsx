import type { Meta, StoryObj } from '@storybook/react'
import { ProductCard } from './ProductCard'

const MOCK = {
  id: '1',
  name: 'Mekhela Chador — Golden Muga Silk',
  price: 8500,
  originalPrice: 11000,
  image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&h=533&fit=crop',
  category: 'Mekhela Chador',
  badge: 'New Arrival',
}

const meta: Meta<typeof ProductCard> = {
  title: 'Molecules/ProductCard',
  component: ProductCard,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  decorators: [
    (Story) => (
      <div className="w-64">
        <Story />
      </div>
    ),
  ],
}
export default meta

type Story = StoryObj<typeof ProductCard>

export const Default: Story = { args: { ...MOCK } }

export const NoDiscount: Story = {
  args: { ...MOCK, originalPrice: undefined, badge: undefined },
}

export const Wishlisted: Story = {
  args: { ...MOCK, isWishlisted: true },
}

export const LongName: Story = {
  args: {
    ...MOCK,
    name: 'Handwoven Assam Silk Mekhela Chador with Traditional Motifs — Limited Edition',
    badge: 'Limited',
  },
}

export const Grid: Story = {
  render: () => (
    <div className="grid grid-cols-2 gap-4 w-[560px]">
      {[
        { ...MOCK, id: '1' },
        { ...MOCK, id: '2', badge: 'Bestseller', originalPrice: undefined },
        { ...MOCK, id: '3', isWishlisted: true, badge: 'Low Stock' },
        { ...MOCK, id: '4', badge: undefined },
      ].map((p) => (
        <ProductCard key={p.id} {...p} />
      ))}
    </div>
  ),
}
