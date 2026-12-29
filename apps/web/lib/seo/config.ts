import type { Metadata } from 'next'
import { business } from '@/lib/content/products'

const officialOrigin = 'https://www.unisane.com'
const preview = 'https://example.invalid'
export const origin = new URL(
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || preview,
)
if (origin.href !== officialOrigin + '/' && origin.href !== preview + '/') {
  throw new Error(
    `Leave NEXT_PUBLIC_SITE_URL unset for previews or use ${officialOrigin} for production`,
  )
}

export const siteMetadata: Metadata = {
  applicationName: 'Unisane',
  icons: {
    icon: [
      {
        url: '/images/brand/favicon-32x32.54e03fada7e7.png',
        type: 'image/png',
        sizes: '32x32',
      },
      {
        url: '/images/brand/favicon.686b57afe79e.svg',
        type: 'image/svg+xml',
        sizes: 'any',
      },
    ],
    apple: {
      url: '/images/brand/apple-touch-icon.4afc52dba36d.png',
      sizes: '180x180',
    },
    other: {
      rel: 'mask-icon',
      url: '/images/brand/safari-pinned-tab.5be498b3a475.svg',
      color: '#121318',
    },
  },
  metadataBase: origin,
  robots: { index: false, follow: true },
}

const pages = {
  home: {
    title: 'Unisane | Software for restaurants, shops and wholesalers',
    description:
      'Explore Unisane POS for café and restaurant orders, billing and daily sales. Find billing, inventory, purchases and accounting software for your business.',
    path: '/',
    image: '/images/brand/unisane-share.432442d688a4.png',
    alt: 'Unisane logo with a four-colour kite',
  },
  business: {
    title:
      'Billing & Inventory Software for Small Businesses | Unisane Business',
    description:
      'Make GST or non-GST bills, check available stock, and keep track of customer dues and supplier bills. For retailers, wholesalers and distributors.',
    path: business,
    image: '/images/payment.86d4c53330bf.webp',
    alt: 'A shopkeeper checks a customer payment on her laptop',
  },
}

export function pageMetadata(
  page: keyof typeof pages | typeof pages.home,
): Metadata {
  const { title, description, path, image, alt } =
    typeof page === 'string' ? pages[page] : page
  const images = [{ url: new URL(image, origin), alt }]
  return {
    title,
    description,
    alternates: { canonical: path, languages: { 'en-IN': path } },
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      siteName: 'Unisane',
      title,
      description,
      url: path,
      images,
    },
    twitter: { card: 'summary_large_image', title, description, images },
  }
}
