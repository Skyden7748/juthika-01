export type Product = {
  id: string
  name: string
  slug: string
  description: string
  price: number
  images: string[]
  category: string
  tags: string[]
  sizes: string[]
  stock: number
  featured: boolean
  created_at: string
}

export type Category = {
  id: string
  name: string
  slug: string
  image?: string
}

export type Order = {
  id: string
  user_id: string
  items: OrderItem[]
  total: number
  status: 'pending' | 'paid' | 'shipped' | 'delivered' | 'cancelled'
  stripe_payment_intent_id?: string
  created_at: string
}

export type OrderItem = {
  product_id: string
  product_name: string
  price: number
  quantity: number
  size?: string
}

export type Profile = {
  id: string
  email: string
  full_name?: string
  avatar_url?: string
  role: 'customer' | 'admin'
  created_at: string
}
