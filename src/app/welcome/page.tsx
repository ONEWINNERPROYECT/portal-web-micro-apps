import { useEffect, useState } from "react"
import { useAuth } from "@/context/AuthContext"
import { ProtectedRoute } from "@/components/ProtectedRoute"
import { User, Mail, Calendar, Shield, CheckCircle, Clock, Sparkles } from "lucide-react"
import { useTranslation } from "@/context/LanguageContext"
import { GlassCard } from "@/components/ui/GlassCard"

function ComingSoonPage() {
  const { user } = useAuth()
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })
  const [isLoaded, setIsLoaded] = useState(false)
  const { t } = useTranslation()

  useEffect(() => {
    setIsLoaded(true)

    const targetDate = new Date('2025-07-04T09:00:00')

    const calculateTimeLeft = () => {
      const now = new Date()
      const difference = targetDate.getTime() - now.getTime()

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        })
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 })
      }
    }

    calculateTimeLeft()
    const timer = setInterval(calculateTimeLeft, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <div className="min-h-screen bg-linear-to-b from-background via-background to-primary/5">
      <div className="container mx-auto px-4 py-16">
        <div className="mx-auto max-w-5xl">
          <div className="mb-12 text-center">
            <div
              className={`mb-8 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary ring-1 ring-primary/20 ${isLoaded ? 'animate-in fade-in zoom-in-75 duration-700' : ''}`}
            >
              <Sparkles className="h-4 w-4" />
              <span>{t('welcome.buildingSomethingAmazing') || "Building something amazing"}</span>
            </div>

            <h1
              className={`mb-4 text-6xl font-bold tracking-tight text-foreground md:text-8xl ${isLoaded ? 'animate-in fade-in slide-in-from-top-8 duration-700 delay-100' : ''}`}
            >
              {t('welcome.title') || "Welcome"},
              <span className="bg-linear-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                {' '}
                {user?.email?.split('@')[0] || 'User'}
              </span>
            </h1>

            <p
              className={`mx-auto max-w-2xl text-xl text-muted-foreground ${isLoaded ? 'animate-in fade-in duration-700 delay-200' : ''}`}
            >
              {t('welcome.subtitle') || "Your premium micro-apps portal is almost ready. Get ready to experience something special."}
            </p>
          </div>

          <div
            className={`grid grid-cols-1 gap-8 md:grid-cols-3 ${isLoaded ? 'animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300' : ''}`}
          >
            <GlassCard glowColor="blue" hoverEffect>
              <div className="absolute inset-0 bg-linear-to-br from-blue-500/10 to-transparent" />
              <div className="relative">
                <div className="mb-6 rounded-full bg-blue-500/20 p-3 ring-4 ring-blue-500/30">
                  <User className="h-8 w-8 text-blue-400" />
                </div>
                <h3 className="mb-2 text-xl font-semibold text-foreground">{t('welcome.user') || "User Profile"}</h3>
                <p className="text-muted-foreground">Manage your account settings and preferences</p>
              </div>
            </GlassCard>

            <GlassCard glowColor="green" hoverEffect>
              <div className="absolute inset-0 bg-linear-to-br from-green-500/10 to-transparent" />
              <div className="relative">
                <div className="mb-6 rounded-full bg-green-500/20 p-3 ring-4 ring-green-500/30">
                  <Mail className="h-8 w-8 text-green-400" />
                </div>
                <h3 className="mb-2 text-xl font-semibold text-foreground">{t('welcome.messages') || "Messages"}</h3>
                <p className="text-muted-foreground">View your inbox and notifications</p>
              </div>
            </GlassCard>

            <GlassCard glowColor="purple" hoverEffect>
              <div className="absolute inset-0 bg-linear-to-br from-purple-500/10 to-transparent" />
              <div className="relative">
                <div className="mb-6 rounded-full bg-purple-500/20 p-3 ring-4 ring-purple-500/30">
                  <Shield className="h-8 w-8 text-purple-400" />
                </div>
                <h3 className="mb-2 text-xl font-semibold text-foreground">{t('welcome.security') || "Security"}</h3>
                <p className="text-muted-foreground">Access your security dashboard</p>
              </div>
            </GlassCard>
          </div>

          <GlassCard className="mt-16" glowColor="none" hoverEffect={false}>
            <div className="mb-8 text-center">
              <h2 className="mb-4 text-3xl font-bold text-foreground">{t('welcome.launchCountdown') || "Launch Countdown"}</h2>
              <p className="text-muted-foreground">We're getting ready to transform your experience</p>
            </div>

            <div className="grid grid-cols-4 gap-6">
              {[
                { label: t('welcome.days') || "Days", value: timeLeft.days },
                { label: t('welcome.hours') || "Hours", value: timeLeft.hours },
                { label: t('welcome.minutes') || "Minutes", value: timeLeft.minutes },
                { label: t('welcome.seconds') || "Seconds", value: timeLeft.seconds },
              ].map((item, index) => (
                <div key={index} className="text-center">
                  <div className="relative mb-2 inline-block">
                    <div className="rounded-xl bg-linear-to-br from-primary/20 to-primary/5 p-4 ring-1 ring-primary/30">
                      <div className="text-3xl font-bold text-foreground md:text-4xl">
                        {String(item.value).padStart(2, '0')}
                      </div>
                    </div>
                  </div>
                  <div className="text-sm text-muted-foreground">{item.label}</div>
                </div>
              ))}
            </div>

            <div className="mt-12 flex items-center justify-center gap-2 text-sm text-muted-foreground">
              <Clock className="h-4 w-4" />
              <span>Launch scheduled for July 4, 2025 at 9:00 AM</span>
            </div>
          </GlassCard>

          <div className="mt-12 text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-green-500/10 px-6 py-3 text-sm font-medium text-green-400 ring-1 ring-green-500/30">
              <CheckCircle className="h-4 w-4" />
              <span>{t('welcome.readyForExclusiveBetaAccess') || "Ready for exclusive beta access"}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function WelcomePage() {
  return (
    <ProtectedRoute>
      <ComingSoonPage />
    </ProtectedRoute>
  )
}