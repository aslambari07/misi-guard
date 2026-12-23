import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  allowedDevOrigins: ['127.0.0.1'],
  // QA can use an isolated build directory while a developer server is active.
  distDir: process.env.MISI_GUARD_DIST_DIR ?? '.next',
  // Keep the synthetic dataset available when a deployment chooses to ship the
  // local JSON snapshot. The read-only Vercel fallback does not depend on it.
  outputFileTracingIncludes: {
    '/*': ['./data/misi-guard.json'],
  },
};

export default nextConfig;
