import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Unisane',
    short_name: 'Unisane',
    background_color: '#ffffff',
    theme_color: '#ffffff',
    icons: [
      {
        src: '/images/brand/icon-192.af9dbe434bbd.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/images/brand/icon-512.ef57a707945a.png',
        sizes: '512x512',
        type: 'image/png',
      },
      {
        src: '/images/brand/icon-maskable-512.a551a285f6ea.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
  }
}
