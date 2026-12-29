import Link from 'next/link'
import {
  businessLabels,
  businessPath,
  restaurant,
  type BusinessPage,
} from '@/lib/content/products'

export function BusinessLinks({
  pages,
  pathname,
}: {
  pages: readonly BusinessPage[]
  pathname?: string
}) {
  return pages.map((id) => (
    <Link
      key={id}
      prefetch={false}
      href={businessPath(id)}
      aria-current={pathname === businessPath(id) ? 'page' : undefined}
    >
      {businessLabels[id]}
    </Link>
  ))
}

export function RestaurantIndustries() {
  return (
    <>
      <a href={restaurant + '/cafe'}>Cafés</a>
      <a href={restaurant}>Restaurants</a>
      <a href={restaurant + '/bakery'}>Bakeries</a>
    </>
  )
}
