import { restaurantResources } from '@/lib/content/products'

export function RestaurantResources() {
  return restaurantResources.map(({ name, href }) => (
    <a key={href} href={href}>
      {name}
    </a>
  ))
}
