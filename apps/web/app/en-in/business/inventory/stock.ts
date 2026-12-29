import type { ItemPhotoName } from '@/components/business/item-photo'

export const locations = ['Shop', 'Godown'] as const
export type Location = (typeof locations)[number]

type Item = {
  name: string
  photo: ItemPhotoName
  code: string
  price: number
  shop: number
  godown: number
  reserved: number
  minimum: number | null
}

export const notebooks = {
  name: 'A5 ruled notebooks',
  photo: 'notebook',
  code: 'NB-A5',
  price: 48,
  shop: 12,
  godown: 64,
  reserved: 0,
  minimum: 16,
} satisfies Item

export const catalogue: Item[] = [
  notebooks,
  {
    name: 'Kraft gift bags',
    code: 'BAG-KFT-M',
    photo: 'bag',
    price: 30,
    shop: 20,
    godown: 30,
    reserved: 0,
    minimum: null,
  },
  {
    name: 'Satin ribbon rolls',
    code: 'RBN-SAT-25',
    photo: 'ribbon',
    price: 75,
    shop: 10,
    godown: 12,
    reserved: 0,
    minimum: null,
  },
]

export const pens: Item = {
  name: 'Blue ballpoint pens',
  photo: 'pens',
  code: 'PEN-BLU',
  price: 12,
  shop: 36,
  godown: 72,
  reserved: 24,
  minimum: null,
}

export const paper = {
  name: 'A4 copier paper',
  photo: 'paper',
  code: 'PPR-A4',
  price: 245,
  shop: 0,
  godown: 18,
  reserved: 0,
  minimum: 10,
} satisfies Item

export function balance(item: Item, place: Location) {
  // Reservations apply to the godown and reorder levels to the shop.
  const shop = place === 'Shop'
  const onHand = shop ? item.shop : item.godown
  const reserved = shop ? 0 : item.reserved
  const minimum = shop ? item.minimum : null
  const available = onHand - reserved
  const status =
    onHand === 0
      ? 'Out of stock'
      : minimum !== null && available <= minimum
        ? 'Low stock'
        : 'In stock'
  return { place, onHand, reserved, minimum, available, status }
}

export function pieces(count: number) {
  return count + (count === 1 ? ' piece' : ' pieces')
}

export const screens = {
  items: {
    title: 'Items in Trade',
    caption: 'Select an item to check its stock and pricing.',
    src: '/marketing/inventory/items.1465857ee891.png',
    width: 1440,
    height: 900,
    alt: 'Trade Items workspace with A4 copier paper selected and 20 pieces available at Main store.',
  },
  import: {
    title: 'Import items from Excel',
    caption:
      'Open Import items in Utilities to review names, codes and units before importing your CSV.',
    src: '/marketing/inventory/import-items.583da72511bf.png',
    width: 1440,
    height: 900,
    alt: 'Trade Utilities with options to import items, export units and print barcode labels.',
  },
}
