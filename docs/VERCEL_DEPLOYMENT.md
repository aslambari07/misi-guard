# Vercel Public Demo Deployment

MISI-GUARD can be deployed to Vercel as a public, synthetic, read-only
competition demo. This is a deployment posture, not a claim of production
readiness or official institutional use.

## Deployment posture

- `MISI_GUARD_READ_ONLY=true` is the explicit documented setting.
- Vercel is fail-closed to read-only mode even if that variable is omitted.
- All protected pages and API routes still require the HTTP-only demo session.
- All non-authentication API mutations return `405` after authentication.
- The public demo never writes the local JSON file.
- If `data/misi-guard.json` is absent from the deployment, the same deterministic
  synthetic snapshot is generated in memory from `src/lib/seed.ts`.
- The seed data contains no real infrastructure, telemetry, credentials, or
  classified information.

## Required Vercel environment variables

Configure these for the **Production** environment, and repeat for Preview if
preview deployments are used:

```text
MISI_GUARD_DEMO_SESSION_TOKEN=<fresh random value of at least 32 characters>
MISI_GUARD_READ_ONLY=true
NEXT_PUBLIC_SITE_URL=https://<your-vercel-domain>
```

Generate the session token locally and paste it into Vercel as an encrypted
server environment variable:

```bash
openssl rand -hex 32
```

Do not use `NEXT_PUBLIC_` for the session token. Do not commit the generated
value. Do not set `MISI_GUARD_DATA_FILE` on Vercel; it is only a local QA
override and is not durable serverless storage.

## Exact deployment steps

1. Push the repository to the competition's authorized Git provider.
2. Import the project into Vercel and keep the detected Next.js framework.
3. Confirm the project uses Node.js 20.x or a compatible version in the
   declared `package.json` engine range (`>=20.9.0 <23`).
4. Add the three environment variables above without exposing the session
   token to Preview/Production logs.
5. Deploy with the repository `vercel.json` settings (`npm ci`, `npm run build`).
6. Verify the deployment manually:
   - `/` is publicly accessible.
   - `/login` creates the demo session.
   - `/dashboard` redirects to `/login` without that session.
   - authenticated GET pages and read APIs work.
   - authenticated POST/PATCH/DELETE mutations return `405`.
   - refresh and direct navigation preserve the read-only demo behavior.
7. Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS URL and redeploy if the domain
   changed. The production metadata must not use localhost.

## What this does not provide

This mode is not a multi-user application database. Writes are intentionally
disabled because local JSON persistence is not durable across serverless
instances. It also does not provide password authentication, RBAC, CSRF tokens,
rate limiting, external identity, or an independent audit ledger. Do not use it
for real infrastructure or operational decisions.

No Vercel deployment is claimed by this repository audit until a human deploys
it and verifies the resulting URL.
