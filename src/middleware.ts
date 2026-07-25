import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { cookies } from 'next/headers'

const publicRoutes = ['/login', '/signup', '/forgot-password', '/auth']
const protectedRoutes = ['/']

export async function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname

  const isPublicRoute = publicRoutes.some(route => path === route || path.startsWith(route + '/'))
  const isProtectedRoute = protectedRoutes.some(route => path === route || path.startsWith(route + '/'))

  // Si es una ruta pública, permitir acceso
  if (isPublicRoute) {
    return NextResponse.next()
  }

  // Si es una ruta protegida, verificar sesión
  if (isProtectedRoute) {
    const cookieStore = await cookies()
    const sessionCookie = cookieStore.get('next-auth.session-token')

    if (!sessionCookie) {
      const url = new URL('/login', request.url)
      url.searchParams.set('callbackUrl', path)
      return NextResponse.redirect(url)
    }
  }

  // Si no es ni pública ni protegida, redirigir a login
  const url = new URL('/login', request.url)
  return NextResponse.redirect(url)
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}
