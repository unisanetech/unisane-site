import path from 'node:path'
import { fileURLToPath } from 'node:url'

const workspaceRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../..',
)

/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
  async headers() {
    if (process.env.NODE_ENV !== 'production') return []
    return [
      {
        source:
          '/:path*.:hash([a-f0-9]{12}).:ext(avif|ico|jpeg|jpg|png|svg|webp)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ]
  },
  turbopack: {
    root: workspaceRoot,
  },
}

export default nextConfig
