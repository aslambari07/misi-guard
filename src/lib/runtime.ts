/**
 * Runtime flags that are safe to import from both the Node.js server and
 * Next.js middleware. Keep this module free of Node-only APIs.
 */

export function isTruthyFlag(value: string | undefined): boolean {
  return value?.trim().toLowerCase() === '1' || value?.trim().toLowerCase() === 'true' || value?.trim().toLowerCase() === 'yes';
}

/**
 * Vercel deployments are read-only by default because the JSON repository is
 * not a durable multi-instance persistence layer. Local development can opt in
 * explicitly with MISI_GUARD_READ_ONLY=true for parity testing.
 */
export function isReadOnlyDemo(): boolean {
  // Never allow a Vercel deployment to opt into local JSON writes by accident.
  if (isVercelRuntime()) return true;
  if (process.env.MISI_GUARD_READ_ONLY !== undefined) return isTruthyFlag(process.env.MISI_GUARD_READ_ONLY);
  return false;
}

export function isVercelRuntime(): boolean {
  return process.env.VERCEL === '1' || Boolean(process.env.VERCEL_ENV);
}
