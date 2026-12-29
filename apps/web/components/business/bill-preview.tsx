import type { ReactNode } from 'react'
import { UserRound } from 'lucide-react'
import { ItemPhoto, type ItemPhotoName } from './item-photo'
import rows from './bill-preview.module.css'
import { ProductPreview } from '@/components/shared/product-preview'
import { money } from './money'
import { newSaleScreen } from './screens'
import styles from './showcase.module.css'

export function BillPreview({
  id,
  business,
  total,
  received,
  receivedLabel = 'Received',
  screen = newSaleScreen,
  children,
}: {
  id?: string
  business: string
  total: number
  received: number
  receivedLabel?: string
  screen?: typeof newSaleScreen
  children: ReactNode
}) {
  return (
    <div id={id} className={styles.preview}>
      <ProductPreview product="Trade" business={business} {...screen}>
        {children}
        <dl className={styles.totals}>
          <div>
            <dt>Bill total</dt>
            <dd>{money(total)}</dd>
          </div>
          <div>
            <dt>{receivedLabel}</dt>
            <dd>{money(received)}</dd>
          </div>
          <div>
            <dt>Balance due</dt>
            <dd>{money(total - received)}</dd>
          </div>
        </dl>
      </ProductPreview>
    </div>
  )
}

export function SaleItems({
  buyer,
  lines,
}: {
  buyer: string
  lines: readonly {
    name: string
    photo: ItemPhotoName
    quantity: number
    rate: number
  }[]
}) {
  return (
    <>
      <div className={rows.heading}>
        <strong>New sale</strong>
        <span>
          <UserRound size={16} /> {buyer}
        </span>
      </div>
      {lines.map((item) => (
        <div className={rows.line} key={item.name}>
          <ItemPhoto item={item} />
          <div>
            <strong>{item.name}</strong>
            <small>
              {item.quantity} × {money(item.rate)}
            </small>
          </div>
          <b>{money(item.quantity * item.rate)}</b>
        </div>
      ))}
    </>
  )
}
