import type { Metadata } from 'next'
import { GeistSans, GeistMono } from 'next/font/google'
const geistSans = Geist({ subsets: ['latin'] });
const geistMono = GeistMono({ subsets: ['latin'] });
import './globals.css'
import { AuthProvider } from '@/context/AuthContext'
import { LanguageProvider } from '@/context/LanguageContext'
import { ToastProvider } from '@/components/ui/Toast'

export const metadata: Metadata = {
  title: "Micro-Apps Portal",
  description: "Premium coming soon page for micro-apps portal",
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="min-h-screen antialiased bg-background text-foreground">
        <AuthProvider>
          <LanguageProvider>
            <ToastProvider>
              {children}
            </ToastProvider>
          </LanguageProvider>
        </AuthProvider>
      </body>
    </html>
  )
}
