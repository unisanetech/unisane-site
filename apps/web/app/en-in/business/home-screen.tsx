import { Clock3 } from 'lucide-react'
import styles from '@/components/business/showcase.module.css'
import { ItemPhoto } from '@/components/business/item-photo'
import { money } from '@/components/business/money'
import { BillPreview } from '@/components/business/bill-preview'
import { business, buyer, hinge, invoice, issued, receipt, total } from './day'
import record from '@/components/business/record-preview.module.css'
import ui from './home-screen.module.css'

export function HomeScreen() {
  return (
    <div className={styles.scene} id="sample-business">
      <div className={ui.owner} aria-hidden="true" />
      <div className={ui.carton} aria-hidden="true" />
      <BillPreview
        id="business-overview"
        business={business}
        total={total}
        received={receipt}
        screen={{
          title: 'New sale in Trade',
          src: '/marketing/business/new-sale-phone.820ae0ff0345.png',
          width: 390,
          height: 844,
          alt: 'Trade’s phone checkout with a notepad, spiral binding and a paper sleeve totalling ₹130.',
          caption: 'Check the items and total before taking payment.',
        }}
      >
        <div id="sales-management" className={record.party}>
          <div>
            <strong>{buyer}</strong>
            <small>{invoice}</small>
          </div>
          <span>
            <Clock3 size={14} /> Part paid
          </span>
        </div>
        <div className={record.item}>
          <ItemPhoto item={hinge} />
          <div>
            <strong>{hinge.name}</strong>
            <small>
              {issued} pcs × {money(hinge.rate)}
            </small>
          </div>
          <div>
            <small>Stock after sale</small>
            <b>{hinge.stock} pcs</b>
          </div>
        </div>
      </BillPreview>
    </div>
  )
}
