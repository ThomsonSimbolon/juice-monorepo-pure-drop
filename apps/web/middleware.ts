import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { verifyAuthToken, AUTH_COOKIE_NAME } from './lib/auth-token';

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get(AUTH_COOKIE_NAME)?.value;

  // Verify JWT if token is present
  const user = token ? await verifyAuthToken(token) : null;

  // 1. If visiting login page while already authenticated, redirect to appropriate portal
  if (pathname === '/login') {
    if (user) {
      if (user.role === 'admin') {
        return NextResponse.redirect(new URL('/admin', request.url));
      }
      if (user.role === 'operator') {
        return NextResponse.redirect(new URL('/operator', request.url));
      }
      if (user.role === 'courier') {
        return NextResponse.redirect(new URL('/courier', request.url));
      }
      return NextResponse.redirect(new URL('/', request.url));
    }
    return NextResponse.next();
  }

  // 2. Protected routes validation
  const isAdminRoute = pathname.startsWith('/admin');
  const isOperatorRoute = pathname.startsWith('/operator');
  const isCourierRoute = pathname.startsWith('/courier');

  if (isAdminRoute || isOperatorRoute || isCourierRoute) {
    if (!user) {
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('callbackUrl', pathname);
      return NextResponse.redirect(loginUrl);
    }

    // Role-Based Authorization
    if (isAdminRoute && user.role !== 'admin') {
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('error', 'unauthorized_role');
      return NextResponse.redirect(loginUrl);
    }

    if (isOperatorRoute && user.role !== 'operator' && user.role !== 'admin') {
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('error', 'unauthorized_role');
      return NextResponse.redirect(loginUrl);
    }

    if (isCourierRoute && user.role !== 'courier' && user.role !== 'admin') {
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('error', 'unauthorized_role');
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/admin/:path*',
    '/operator/:path*',
    '/courier/:path*',
    '/login'
  ]
};
