import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  agentRules: false,
  env: { UMCINE_MEMBER_API_PATH: '/api/member' },
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'image.tmdb.org',
        port: '',
        pathname: '/t/p/**',
        search: '',
      },
    ],
  },
}

export default nextConfig
