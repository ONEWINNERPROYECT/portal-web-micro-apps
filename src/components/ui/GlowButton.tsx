'use client'
import { forwardRef } from 'react'

interface GlowButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  glowColor?: 'purple' | 'pink' | 'blue' | 'green' | 'none'
  loading?: boolean
}

const GlowButton = forwardRef<HTMLButtonElement, GlowButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      glowColor = 'purple',
      loading = false,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    const getVariantClasses = () => {
      switch (variant) {
        case 'primary':
          return 'bg-linear-to-r from-primary to-primary/80 text-primary-foreground';
        case 'secondary':
          return 'bg-linear-to-r from-secondary to-secondary/80 text-secondary-foreground';
        case 'outline':
          return 'border border-border/50 bg-card/50 backdrop-blur-xl text-foreground';
        case 'ghost':
          return 'bg-transparent text-foreground';
        default:
          return 'bg-linear-to-r from-primary to-primary/80 text-primary-foreground';
      }
    };

    const getSizeClasses = () => {
      switch (size) {
        case 'sm':
          return 'py-2 px-4 text-sm';
        case 'md':
          return 'py-4 px-6 text-base';
        case 'lg':
          return 'py-6 px-8 text-lg';
        default:
          return 'py-4 px-6 text-base';
      }
    };

    const getGlowClasses = () => {
      switch (glowColor) {
        case 'purple':
          return 'shadow-purple-500/30 hover:shadow-2xl';
        case 'pink':
          return 'shadow-pink-500/30 hover:shadow-2xl';
        case 'blue':
          return 'shadow-blue-500/30 hover:shadow-2xl';
        case 'green':
          return 'shadow-green-500/30 hover:shadow-2xl';
        default:
          return '';
      }
    };

    const baseClasses = `group relative overflow-hidden rounded-xl font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed ${getVariantClasses()} ${getSizeClasses()} ${getGlowClasses()} ${className}`;

    return (
      <button ref={ref} className={baseClasses} disabled={disabled || loading} {...props}>
        <span className="relative flex items-center justify-center gap-2">
          {children}
        </span>
      </button>
    )
  }
)

GlowButton.displayName = 'GlowButton'

export { GlowButton }
export type { GlowButtonProps }