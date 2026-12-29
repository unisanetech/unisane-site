import styles from './item-photo.module.css'

// Each entry selects one product photograph from its sheet.
const photos = {
  notebook: [styles.stationery, '0 0'],
  paper: [styles.stationery, '100% 0'],
  pens: [styles.stationery, '0 100%'],
  tape: [styles.stationery, '100% 100%'],
  bag: [styles.gifts, '0 0'],
  ribbon: [styles.gifts, '100% 0'],

  'navy-polo': [styles.garments, '0 0'],
  'rust-tee': [styles.garments, '100% 0'],
  'blue-shirts': [styles.garments, '0 100%'],
  jeans: [styles.garments, '100% 100%'],

  atta: [styles.groceries, '0 0'],
  'sunflower-oil': [styles.groceries, '50% 0'],
  'tea-box': [styles.groceries, '100% 0'],
  'toor-dal': [styles.groceries, '0 100%'],
  biscuits: [styles.groceries, '50% 100%'],

  'gift-bag': [styles.counter, '0 0'],
  'pink-ribbon': [styles.counter, '50% 0'],
  'open-notebook': [styles.counter, '100% 0'],
  'folded-bags': [styles.counter, '0 100%'],
  'ribbon-pair': [styles.counter, '50% 100%'],
  'spiral-notebook': [styles.counter, '100% 100%'],

  'paper-reams': [styles.supplier, '0 0'],
  'purple-notebook': [styles.supplier, '50% 0'],
  'pen-pack': [styles.supplier, '100% 0'],
  'tape-pair': [styles.supplier, '0 100%'],

  'notebook-box': [styles.accounts, '0 0'],
  'shop-keys': [styles.accounts, '100% 0'],

  chips: [styles.snacks, '0 0'],
  bhujia: [styles.snacks, '100% 0'],
  peanuts: [styles.snacks, '0 100%'],
  popcorn: [styles.snacks, '100% 100%'],

  hinge: [styles.hardware, '0 0'],
  handle: [styles.hardware, '50% 0'],
  screws: [styles.hardware, '100% 0'],
  parcel: [styles.hardware, '0 100%'],
  'hinge-stack': [styles.hardware, '50% 100%'],
  'lever-handle': [styles.hardware, '100% 100%'],
} as const

export type ItemPhotoName = keyof typeof photos

export function ItemPhoto({ item }: { item: { photo: ItemPhotoName } }) {
  const [sheet, backgroundPosition] = photos[item.photo]
  return (
    <i
      aria-hidden="true"
      className={styles.photo + ' ' + sheet}
      data-photo={item.photo}
      style={{ backgroundPosition }}
    />
  )
}
