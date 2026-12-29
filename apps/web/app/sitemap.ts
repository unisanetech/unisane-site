import type { MetadataRoute } from 'next'
import { origin } from '@/lib/seo/config'
import {
  audiences,
  business,
  businessPath,
  features,
} from '@/lib/content/products'

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '/',
    business,
    ...features.map(businessPath),
    ...audiences.map(businessPath),
    businessPath('pricing'),
  ]
  return paths.map((path) => ({ url: new URL(path, origin).href }))
}
