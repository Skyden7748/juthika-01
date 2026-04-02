'use client'

import Image from 'next/image'
import { Heart, ShoppingBag } from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/lib/utils'
import { Badge } from '@/components/primitives/Badge'
import { Button } from '@/components/primitives/Button'

export interface ProductCardProps {
  id: string
  name: string
  price: number
  originalPrice?: number
  image: string
  category?: string
  badge?: string
  isWishlisted?: boolean
  onAddToCart?: (id: string) => void
  onWishlist?: (id: string) => void
  onClick?: (id: string) => void
  className?: string
}

export function ProductCard({
  id,
  name,
  price,
  originalPrice,
  image,
  category,
  badge,
  isWishlisted = false,
  onAddToCart,
  onWishlist,
  onClick,
  className,
}: ProductCardProps) {
  const [wishlisted, setWishlisted] = useState(isWishlisted)
  const discount = originalPrice
    ? Math.round(((originalPrice - price) / originalPrice) * 100)
    : null

  function handleWishlist(e: React.MouseEvent) {
    e.stopPropagation()
    setWishlisted((w) => !w)
    onWishlist?.(id)
  }

  function handleAddToCart(e: React.MouseEvent) {
    e.stopPropagation()
    onAddToCart?.(id)
  }

  return (
    <article
      className={cn(
        'group relative flex flex-col rounded-[var(--radius-lg)] overflow-hidden bg-white border border-[var(--color-border)] shadow-[var(--shadow-sm)] hover:shadow-[var(--shadow-md)] transition-shadow duration-250 cursor-pointer',
        className
      )}
      onClick={() => onClick?.(id)}
    >
      {/* Image */}
      <div className="relative aspect-[3/4] overflow-hidden bg-[var(--color-cream)]">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover transition-transform duration-400 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {badge && <Badge variant="default" size="sm">{badge}</Badge>}
          {discount && <Badge variant="error" size="sm">-{discount}%</Badge>}
        </div>

        {/* Wishlist */}
        <button
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          onClick={handleWishlist}
          className="absolute top-3 right-3 h-9 w-9 flex items-center justify-center rounded-full bg-white/80 backdrop-blur-sm border border-[var(--color-border)] hover:bg-white transition-colors"
        >
          <Heart
            className={cn('h-4 w-4 transition-colors', wishlisted ? 'fill-[var(--color-maroon)] text-[var(--color-maroon)]' : 'text-[var(--color-ink-subtle)]')}
          />
        </button>

        {/* Add to cart — visible on hover */}
        <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-250">
          <Button
            variant="primary"
            size="sm"
            className="w-full"
            leftIcon={<ShoppingBag className="h-4 w-4" />}
            onClick={handleAddToCart}
          >
            Add to Cart
          </Button>
        </div>
      </div>

      {/* Info */}
      <div className="p-4 flex flex-col gap-1">
        {category && (
          <span className="text-xs text-[var(--color-ink-subtle)] uppercase tracking-wide">{category}</span>
        )}
        <h3 className="text-sm font-medium text-[var(--color-ink)] line-clamp-2 leading-snug">{name}</h3>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-base font-semibold text-[var(--color-ink)]">
            ₹{price.toLocaleString('en-IN')}
          </span>
          {originalPrice && (
            <span className="text-sm text-[var(--color-ink-subtle)] line-through">
              ₹{originalPrice.toLocaleString('en-IN')}
            </span>
          )}
        </div>
      </div>
    </article>
  )
}
