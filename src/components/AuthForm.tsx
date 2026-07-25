'use client'
"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { useAuth } from "@/context/AuthContext"
import { Mail, Lock, User, ArrowRight, AlertCircle, CheckCircle } from "lucide-react"
import { FormEvent } from "react"
import { useLanguage } from "@/context/LanguageContext"
import { GlassCard } from "@/components/ui/GlassCard"
import { GlowButton } from "@/components/ui/GlowButton"
import { Input } from "@/components/ui/Input"

type AuthFormProps = {
  type: "login" | "signup" | "forgot-password"
  onSuccess?: () => void
}

export function AuthForm({ type, onSuccess }: AuthFormProps) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [fullName, setFullName] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  const { signInWithEmail, signUpWithEmail, resetPassword } = useAuth()
  const { language } = useLanguage()

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      if (type === "login") {
        const { error } = await signInWithEmail(email, password)
        if (error) setError(error.message)
        else {
          setSuccess(true)
          onSuccess?.()
        }
      } else if (type === "signup") {
        const { error, user } = await signUpWithEmail(email, password, fullName)
        if (error) setError(error.message)
        else {
          setSuccess(true)
          onSuccess?.()
        }
      } else if (type === "forgot-password") {
        const { error } = await resetPassword(email)
        if (error) setError(error.message)
        else {
          setSuccess(true)
          onSuccess?.()
        }
      }
    } catch (err) {
      setError("Error")
    } finally {
      setLoading(false)
    }
  }

  const getSubtitle = () => {
    switch (type) {
      case "login": return "Enter your credentials to access your account"
      case "signup": return "Create your account to get started"
      case "forgot-password": return "Enter your email to reset your password"
    }
  }

  const getButtonText = () => {
    switch (type) {
      case "login": return loading ? "Signing in..." : "Sign In"
      case "signup": return loading ? "Creating account..." : "Create Account"
      case "forgot-password": return loading ? "Sending reset link..." : "Send Reset Link"
    }
  }

  return (
    <GlassCard className="w-full max-w-md p-8" glowColor="purple">
      <div className="mb-8 text-center">
        <div className="mb-4 flex justify-center">
          <div className="h-16 w-16 rounded-2xl bg-linear-to-r from-primary to-primary/80 flex items-center justify-center">
            <span className="text-white font-bold text-xl">M</span>
          </div>
        </div>
        <h1 className="mb-2 text-3xl font-bold tracking-tight">
          <span className="text-gradient">Micro-Apps Portal</span>
        </h1>
        <p className="text-muted-foreground">{getSubtitle()}</p>
      </div>

      {success ? (
        <div className="flex flex-col items-center py-12 text-center">
          <div className="mb-4 rounded-full bg-green-500/20 p-3 ring-4 ring-green-500/30">
            <CheckCircle className="h-8 w-8 text-green-400" />
          </div>
          <h3 className="mb-2 text-lg font-semibold text-foreground">{"Success"}</h3>
          <p className="text-muted-foreground">
            {type === "login" && ("You are now signed in!")}
            {type === "signup" && ("Your account has been created!")}
            {type === "forgot-password" && ("Check your email for reset instructions.")}
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          {type === "signup" && (
            <div className="space-y-2">
              <label htmlFor="fullName" className="text-sm font-medium text-foreground">
                {"Full Name"}
              </label>
              <Input
                id="fullName"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required={type === "signup"}
                leftIcon={<User className="h-5 w-5" />}
                placeholder={"John Doe"}
              />
            </div>
          )}

          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium text-foreground">
              {"Email Address"}
            </label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              leftIcon={<Mail className="h-5 w-5" />}
              placeholder={"you@example.com"}
            />
          </div>

          {type !== "forgot-password" && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="text-sm font-medium text-foreground">
                  {"Password"}
                </label>
                {type === "login" && (
                  <a href="/forgot-password" className="text-sm text-primary hover:underline">
                    {"Forgot password?"}
                  </a>
                )}
              </div>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                leftIcon={<Lock className="h-5 w-5" />}
                placeholder="••••••••"
              />
            </div>
          )}

          {error && (
            <div className="mt-2 flex items-center gap-2 rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-red-400">
              <AlertCircle className="h-5 w-5" />
              <p className="text-sm">{error}</p>
            </div>
          )}

          <GlowButton
            type="submit"
            variant="primary"
            glowColor="purple"
            disabled={loading || !email || (!password && type !== "forgot-password")}
          >
            {getButtonText()}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </GlowButton>
        </form>
      )}

      <div className="mt-8 text-center">
        {type === "login" && (
          <p className="text-muted-foreground">
            {"Already have an account?"}{' '}
            <a href="/signup" className="font-medium text-primary hover:underline">
              {"Sign up"}
            </a>
          </p>
        )}
        {type === "signup" && (
          <p className="text-muted-foreground">
            {"Welcome"},{' '}
            <a href="/login" className="font-medium text-primary hover:underline">
              {"Sign in"}
            </a>
          </p>
        )}
      </div>
    </GlassCard>
  )
}