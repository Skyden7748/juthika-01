'use client'

import { cva } from 'class-variance-authority'
import { Loader2 } from 'lucide-react'
import { forwardRef } from 'react'
import { cn } from '@/lib/utils'
import type { ButtonProps } from './Button.types'

export const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer',
  {
    variants: {
      variant: {
        primary:   'bg-[var(--color-maroon)] text-white hover:bg-[var(--color-maroon-dark)] focus-visible:ring-[var(--color-maroon)]',
        secondary: 'bg-[var(--color-cream)] text-[var(--color-ink)] border border-[var(--color-border)] hover:bg-[var(--color-border)] focus-visible:ring-[var(--color-ink)]',
        outline:   'border border-[var(--color-maroon)] text-[var(--color-maroon)] bg-transparent hover:bg-[var(--color-maroon)] hover:text-white focus-visible:ring-[var(--color-maroon)]',
        ghost:     'text-[var(--color-ink)] bg-transparent hover:bg-[var(--color-border)] focus-visible:ring-[var(--color-ink)]',
        destructive: 'bg-red-600 text-white hover:bg-red-700 focus-visible:ring-red-600',
      },
      size: {
        sm:   'h-8  px-3 text-sm  rounded-[var(--radius-sm)]',
        md:   'h-11 px-5 text-base rounded-[var(--radius-md)]',
        lg:   'h-13 px-8 text-lg  rounded-[var(--radius-md)]',
        icon: 'h-10 w-10         rounded-[var(--radius-md)]',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
)

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, isLoading, leftIcon, rightIcon, children, disabled, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          leftIcon
        )}
        {children}
        {!isLoading && rightIcon}
      </button>
    )
  }
)
Button.displayName = 'Button'

export { Button }
