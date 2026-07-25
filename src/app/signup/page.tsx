'use client'

import { AuthForm } from '@/components/AuthForm'
import { GlassCard } from '@/components/ui/GlassCard'

export default function SignupPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-base-100">
      <GlassCard>
        <AuthForm type="signup" />
      </GlassCard>
    </div>
  )
}
