import { NextRequest, NextResponse } from 'next/server';
import { DEMO_SESSION_COOKIE, getDemoSessionToken } from '@/lib/auth';
import { isReadOnlyDemo } from '@/lib/runtime';

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const isLogin = pathname === '/login';
  const isDemoAuth = pathname === '/api/auth/demo';
  const isApi = pathname.startsWith('/api/');
  const isProtected = pathname.startsWith('/api/') || pathname.startsWith('/dashboard') || pathname.startsWith('/assets') || pathname.startsWith('/dependency-map') || pathname.startsWith('/risk-intelligence') || pathname.startsWith('/impact-simulator') || pathname.startsWith('/decision-center') || pathname.startsWith('/audit-logs') || pathname.startsWith('/reports') || pathname.startsWith('/settings') || pathname.startsWith('/incidents');
  if (isProtected && !isLogin && !isDemoAuth && request.cookies.get(DEMO_SESSION_COOKIE)?.value !== getDemoSessionToken()) {
    if (isApi) return NextResponse.json({ error: 'Authentication required for the local demo session.' }, { status: 401 });
    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = '/login';
    loginUrl.searchParams.set('next', pathname);
    return NextResponse.redirect(loginUrl);
  }
  if (isReadOnlyDemo() && isApi && !isDemoAuth && request.method !== 'GET' && request.method !== 'HEAD' && request.method !== 'OPTIONS') {
    return NextResponse.json({ error: 'The public synthetic demo is read-only; mutation endpoints are disabled.' }, { status: 405, headers: { Allow: 'GET, HEAD, OPTIONS' } });
  }
  return NextResponse.next();
}

export const config = { matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'] };
