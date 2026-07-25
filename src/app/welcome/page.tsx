'use client'

import { useEffect } from 'react'
import { useAuth } from '@/context/AuthContext'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { GlassCard } from '@/components/ui/GlassCard'
import { useLanguage } from '@/context/LanguageContext'

export default function WelcomePage() {
  const { user } = useAuth()
  const { language } = useLanguage()

  return (
    <ProtectedRoute>
      <div className="min-h-screen flex items-center justify-center bg-base-100">
        <GlassCard>
          <h1 className="text-3xl font-bold">
            {language === 'es' ? '¡Bienvenido!' : 'Welcome!'}
          </h1>
          <p className="mt-4">
            {language === 'es' ? `Hola, ${user?.email}` : `Hello, ${user?.email}`}
          </p>
        </GlassCard>
      </div>
    </ProtectedRoute>
  )
}
