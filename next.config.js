/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'standalone',
  // Don't advertise the framework in every response
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          // Browsers must trust the declared file type, not guess it
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          // Other sites only learn our domain, not the full page address, from links
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          // Only our own pages may show ours in a frame (the admin preview iframe is ours)
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          // The site never needs these
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ]
  },
}

module.exports = nextConfig
