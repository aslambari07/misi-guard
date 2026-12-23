import { NextResponse } from 'next/server';
import { DEMO_SESSION_COOKIE, getDemoSessionToken } from '@/lib/auth';

export async function POST() {
  const sessionToken = getDemoSessionToken();
  if (!sessionToken) return NextResponse.json({ error: 'Demo session is not configured on this deployment.' }, { status: 503 });
  const response = NextResponse.json({ authenticated: true, scope: 'synthetic-demo' });
  response.cookies.set({ name: DEMO_SESSION_COOKIE, value: sessionToken, httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', path: '/', maxAge: 60 * 60 * 8 });
  return response;
}

export async function DELETE() {
  const response = NextResponse.json({ authenticated: false });
  response.cookies.set({ name: DEMO_SESSION_COOKIE, value: '', httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', path: '/', maxAge: 0 });
  return response;
}
