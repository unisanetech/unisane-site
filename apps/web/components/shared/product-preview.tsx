import type { ComponentProps, ReactNode } from 'react'
import { Maximize2 } from 'lucide-react'
import { Preview } from '@/components/business/examples'
import styles from './product-preview.module.css'

export function ProductPreview({
  product,
  business,
  children,
  ...screen
}: ComponentProps<typeof Preview> & {
  product: 'POS' | 'Trade'
  business: string
  children: ReactNode
}) {
  return (
    <div className={styles.screen}>
      <div className={styles.bar}>
        Unisane {product}
        <span>{business}</span>
        <Preview {...screen} trigger={<Maximize2 size={16} />} />
      </div>
      {children}
    </div>
  )
}
