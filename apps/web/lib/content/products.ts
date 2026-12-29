// Follow the current host. POS and resources are separate static publications.
export const pos = '/en-in/pos'
export const restaurant = pos + '/restaurant'
export const business = '/en-in/business'
export const features = [
  'billing',
  'inventory',
  'purchases',
  'accounting',
] as const
export const audiences = ['retail', 'wholesalers', 'distributors'] as const
export const businessLabels = {
  billing: 'Billing software',
  inventory: 'Inventory management',
  purchases: 'Purchase management',
  accounting: 'Accounting software',
  retail: 'Retail shops',
  wholesalers: 'Wholesalers',
  distributors: 'Distributors',
  pricing: 'Pricing',
}
export type BusinessPage = keyof typeof businessLabels
export function businessPath(page: BusinessPage) {
  return business + '/' + page
}
export const email = 'hello@unisane.com'
const resources = '/en-in/resources/'

export const restaurantResources = [
  {
    name: 'Food cost calculator',
    href: resources + 'food-cost-calculator',
  },
  {
    name: 'Menu template',
    href: resources + 'restaurant-menu-excel',
  },
  {
    name: 'Daily sales sheet',
    href: resources + 'restaurant-daily-sales-report',
  },
  {
    name: 'POS buying guide',
    href: resources + 'choose-restaurant-pos',
  },
] as const
