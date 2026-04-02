import { type VariantProps } from 'class-variance-authority'
import { type ButtonHTMLAttributes } from 'react'
import { buttonVariants } from './Button'

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  isLoading?: boolean
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
}
