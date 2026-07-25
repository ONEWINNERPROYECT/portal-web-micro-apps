"use client"

import { NextRequest, NextResponse } from 'next/server'
import { cookies } from 'next/headers'

const protectedRoutes = ['/welcome', '/welcome/', '/welcome/page', '/auth', '/dashboard', '/profile', '/settings']

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}

export function proxy(request: NextRequest): Promise<NextResponse> {
  const response = NextResponse.next()
  const url = request.nextUrl.clone()
  const path = url.pathname

  const isAuthRoute = path === '/login' || path === '/signup' || path === '/forgot-password' || path.startsWith('/auth/')
  const isProtectedRoute = protectedRoutes.some(route => path === route || path.startsWith(route + '/'))

  if (isProtectedRoute) {
    const cookieStore = await cookies()
    const sessionCookie = cookieStore.get('next-auth.session-token')
    
    if (!sessionCookie) {
      url.pathname = '/login'
      if (!path.startsWith('/welcome')) {
        url.searchParams.set('redirectTo', path)
      }
      return NextResponse.redirect(url)
    }
  }

  if (isAuthRoute && request.cookies.get('next-auth.session-token')) {
    url.pathname = '/welcome'
    return NextResponse.redirect(url)
  }

  return response
}