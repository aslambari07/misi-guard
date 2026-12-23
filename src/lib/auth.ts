import { isVercelRuntime } from './runtime';

export const DEMO_SESSION_COOKIE = 'misi_guard_demo_session';

// The local fallback keeps the offline demo convenient. Vercel deployments
// fail closed unless an opaque server-only token is supplied through the
// environment. This value is never intended to be a production credential.
const LOCAL_DEMO_SESSION_VALUE = 'local-development-only-demo-session';

export function getDemoSessionToken(): string {
  const configured = process.env.MISI_GUARD_DEMO_SESSION_TOKEN?.trim();
  if (configured && configured.length >= 32) return configured;
  return isVercelRuntime() || process.env.NODE_ENV === 'production' ? '' : LOCAL_DEMO_SESSION_VALUE;
}

export function hasConfiguredDemoSessionToken(): boolean {
  return getDemoSessionToken().length >= 32;
}
