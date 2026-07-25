'use client'

import { AuthForm } from '@/components/AuthForm'
import { GlassCard } from '@/components/ui/GlassCard'
import { useLanguage } from '@/context/LanguageContext'

export default function LoginPage() {
  const { language } = useLanguage()
  return (
    <div className="min-h-screen flex items-center justify-center bg-base-100">
      <GlassCard>
        <AuthForm type="login" />
      </GlassCard>
    </div>
  )
}
