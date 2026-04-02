'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import { forwardRef, type InputHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

export const inputVariants = cva(
  'w-full bg-white text-[var(--color-ink)] placeholder:text-[var(--color-ink-subtle)] border transition-colors duration-150 outline-none focus:ring-2 disabled:opacity-50 disabled:cursor-not-allowed',
  {
    variants: {
      variant: {
        default: 'border-[var(--color-border)] focus:border-[var(--color-maroon)] focus:ring-[var(--color-maroon)]/20',
        error:   'border-red-400 focus:border-red-500 focus:ring-red-500/20',
      },
      size: {
        sm: 'h-8  px-3 text-sm  rounded-[var(--radius-sm)]',
        md: 'h-11 px-4 text-base rounded-[var(--radius-md)]',
        lg: 'h-13 px-5 text-lg  rounded-[var(--radius-md)]',
      },
    },
    defaultVariants: { variant: 'default', size: 'md' },
  }
)

export interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'>,
    VariantProps<typeof inputVariants> {
  label?: string
  hint?: string
  error?: string
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, variant, size, label, hint, error, leftIcon, rightIcon, id, ...props }, ref) => {
    const inputId = id ?? label?.toLowerCase().replace(/\s+/g, '-')
    const hasError = !!error

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={inputId} className="text-sm font-medium text-[var(--color-ink)]">
            {label}
          </label>
        )}
        <div className="relative">
          {leftIcon && (
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-ink-subtle)]">
              {leftIcon}
            </span>
          )}
          <input
            ref={ref}
            id={inputId}
            className={cn(
              inputVariants({ variant: hasError ? 'error' : variant, size }),
              leftIcon  && 'pl-9',
              rightIcon && 'pr-9',
              className
            )}
            {...props}
          />
          {rightIcon && (
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-ink-subtle)]">
              {rightIcon}
            </span>
          )}
        </div>
        {(hint || error) && (
          <p className={cn('text-xs', hasError ? 'text-red-500' : 'text-[var(--color-ink-subtle)]')}>
            {error ?? hint}
          </p>
        )}
      </div>
    )
  }
)
Input.displayName = 'Input'

export { Input }
