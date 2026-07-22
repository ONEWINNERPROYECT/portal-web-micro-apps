"use client"

import { AuthForm } from "@/components/AuthForm"
import { ProtectedRoute } from "@/components/ProtectedRoute"

export default function ForgotPasswordPage() {
  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-linear-to-b from-background via-background to-primary/5 flex items-center justify-center px-4">
        <div className="bg-orbe-purple -top-24 -left-24" />
        <div className="bg-orbe-pink -bottom-24 -right-24" />
        <div className="bg-orbe-blue -bottom-24 -left-24" />
        <AuthForm type="forgot-password" onSuccess={() => window.location.href = '/welcome'} />
      </div>
    </ProtectedRoute>
  )
}