'use client'
import { useState } from 'react'
import { useLanguage } from '@/context/LanguageContext'
import { Globe } from 'lucide-react'

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage()

  return (
    <div className="relative inline-block">
      <button
        onClick={() => setLanguage(language === 'es' ? 'en' : 'es')}
        className="flex items-center gap-2 rounded-lg border border-border/50 bg-card/50 px-4 py-2 text-sm font-medium text-foreground transition-all duration-200 hover:bg-card/80 hover:border-border"
      >
        <Globe className="h-4 w-4" />
        <span className="uppercase">{language}</span>
      </button>
    </div>
  )
}