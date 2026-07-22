"use client"

import { AuthForm } from "@/components/AuthForm"
import { ProtectedRoute } from "@/components/ProtectedRoute"
import { useSearchParams } from "next/navigation"
import { Suspense } from "react"

function LoginContent() {
  const searchParams = useSearchParams()
  const redirectTo = searchParams.get('redirectTo') || '/welcome'

  const handleSuccess = () => {
    window.location.href = redirectTo
  }

  return (
    <div className="min-h-screen bg-linear-to-b from-background via-background to-primary/5 flex items-center justify-center px-4">
      <div className="bg-orbe-purple -top-24 -left-24" />
      <div className="bg-orbe-pink -bottom-24 -right-24" />
      <div className="bg-orbe-blue -bottom-24 -left-24" />
      <AuthForm type="login" onSuccess={handleSuccess} />
    </div>
  )
}

export default function LoginPage() {
  return (
    <ProtectedRoute>
      <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
        <LoginContent />
      </Suspense>
    </ProtectedRoute>
  )
}