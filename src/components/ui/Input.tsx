'use client'
import { forwardRef } from 'react'
import { cn } from '@/lib/utils'

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, error = false, leftIcon, rightIcon, ...props }, ref) => {
    const errorClasses = error
      ? 'border-red-500/50 focus:border-red-500 focus:ring-red-500/20'
      : 'border-border/50 focus:border-primary focus:ring-primary/20'

    return (
      <div className="relative">
        {leftIcon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
            {leftIcon}
          </div>
        )}
        <input
          ref={ref}
          className={cn(
            'w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-white/50',
            'transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-purple-500',
            leftIcon && 'pl-10',
            rightIcon && 'pr-10',
            errorClasses,
            className
          )}
          {...props}
        />
        {rightIcon && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
            {rightIcon}
          </div>
        )}
      </div>
    )
  }
)

Input.displayName = 'Input'

export { Input }
export type { InputProps }