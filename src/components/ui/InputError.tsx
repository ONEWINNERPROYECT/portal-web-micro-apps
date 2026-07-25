'use client'
import React from 'react'
import { cn } from '@/lib/utils'

function InputError({ children, className }: { children: React.ReactNode; className?: string }) {
  if (!children) return null

  return (
    <div className={cn('mt-2 flex items-center gap-2 rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-red-400', className)}>
      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
      <p className="text-sm">{children}</p>
    </div>
  )
}

export { InputError }