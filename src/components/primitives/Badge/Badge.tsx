import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

export const badgeVariants = cva(
  'inline-flex items-center gap-1 font-medium transition-colors',
  {
    variants: {
      variant: {
        default:  'bg-[var(--color-maroon)] text-white',
        secondary:'bg-[var(--color-cream)] text-[var(--color-ink)] border border-[var(--color-border)]',
        outline:  'border border-[var(--color-maroon)] text-[var(--color-maroon)] bg-transparent',
        success:  'bg-emerald-100 text-emerald-800',
        warning:  'bg-amber-100 text-amber-800',
        error:    'bg-red-100 text-red-800',
      },
      size: {
        sm: 'px-2   py-0.5 text-xs  rounded-[var(--radius-sm)]',
        md: 'px-2.5 py-1   text-sm  rounded-[var(--radius-sm)]',
      },
    },
    defaultVariants: { variant: 'default', size: 'md' },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, size, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant, size }), className)} {...props} />
}
