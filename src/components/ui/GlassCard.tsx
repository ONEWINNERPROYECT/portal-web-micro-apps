'use client'
import { forwardRef } from 'react'

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  glowColor?: 'purple' | 'pink' | 'blue' | 'green' | 'none'
  hoverEffect?: boolean
}

const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(
  ({ className, glowColor = 'none', hoverEffect = false, ...props }, ref) => {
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

    return (
      <div
        ref={ref}
        className={`relative overflow-hidden rounded-2xl border border-border/50 backdrop-blur-xl bg-card/50 p-8 transition-all duration-300 ${getGlowClasses()} ${hoverEffect ? 'hover:scale-105' : ''} ${className}`}
        {...props}
      />
    )
  }
)

GlassCard.displayName = 'GlassCard'

export { GlassCard }
export type { GlassCardProps }