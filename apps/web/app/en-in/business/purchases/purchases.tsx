import { Maximize2 } from 'lucide-react'
import { Preview } from '@/components/business/examples'
import { ItemPhoto } from '@/components/business/item-photo'
import { money } from '@/components/business/money'
import { QuantityTotal } from '@/components/business/quantity-total'
import { SamplePayment } from '@/components/business/sample-invoice'
import { FeatureLink } from '@/components/business/sections'
import { ProductPreview } from '@/components/shared/product-preview'
import { ConfirmedOrder } from '@/components/business/confirmed-order'
import styles from '@/components/business/showcase.module.css'
import sample from '@/components/shared/sample.module.css'
import { GoodsReceipt } from './goods-receipt'
import ui from './purchases.module.css'

// Trade’s PO-0048. Only the 10 packs on CP-318 count towards that bill.
const order = {
  supplier: 'Cedar Paper Co.',
  ordered: 30,
  received: 18,
  billed: 10,
  rate: 250,
  paid: 1000,
}
const awaitingBill = order.received - order.billed
const panel = styles.sheet + ' ' + sample.sample

export function PurchaseOrder() {
  return (
    <div className={styles.scene} id="purchase-orders">
      <div className={ui.owner} aria-hidden="true" />
      <div className={ui.cartons} aria-hidden="true" />
      <div className={styles.preview}>
        <ProductPreview
          product="Trade"
          business="Willow Home Store"
          title="Purchase order in Trade"
          caption="Of the 18 packs received, 10 are on a supplier bill. Eight still need a bill and 12 are yet to arrive."
          src="/marketing/purchases/purchase-order.58c8b3539517.jpg"
          width={1056}
          height={386}
          alt="Cedar Paper Co. order PO-0048 in Trade with 30 packs of A4 copier paper ordered, 18 received, 10 billed and 12 remaining."
        >
          <ConfirmedOrder
            party={order.supplier}
            reference="Purchase order · PO-0048"
            photo="paper-reams"
            item="A4 copier paper"
            detail={order.ordered + ' packs × ' + money(order.rate)}
            label="Awaiting bill"
            value={awaitingBill + ' packs'}
          />
          <dl className={styles.totals}>
            <div>
              <dt>Received</dt>
              <dd>{order.received} packs</dd>
            </div>
            <div>
              <dt>Billed</dt>
              <dd>{order.billed} packs</dd>
            </div>
            <div>
              <dt>Still to arrive</dt>
              <dd>{order.ordered - order.received} packs</dd>
            </div>
          </dl>
        </ProductPreview>
      </div>
    </div>
  )
}

const tape = { received: 8, rate: 45 }
const notebooks = { bought: 12, rate: 35 }

export function PurchaseExamples() {
  return (
    <section
      className="wrap section"
      id="how-it-works"
      aria-labelledby="trade-demo"
    >
      <h2 id="trade-demo">Try a purchase example</h2>
      <div className={styles.cards + ' ' + sample.cards}>
        <article id="goods-receipts">
          <div className={styles.cardTitle}>
            <h3>Goods receipt</h3>
            <Preview
              title="Receive stock in Trade"
              trigger={<Maximize2 size={16} />}
              caption="Choose the location, add the items that arrived and enter the delivery reference."
              src="/marketing/purchases/receive-stock.d269a45e9ed8.png"
              width={820}
              height={1024}
              alt="Trade’s Receive stock form on a tablet with location, item search, delivery date, reference and supplier."
            />
          </div>
          <div className={panel}>
            <GoodsReceipt />
          </div>
          <FeatureLink page="inventory" targetId="stock-by-location">
            Check stock by location
          </FeatureLink>
        </article>
        <article id="supplier-bills">
          <div className={styles.cardTitle}>
            <h3>Supplier bill</h3>
            <Preview
              title="New bill in Trade"
              trigger={<Maximize2 size={16} />}
              caption="Enter the supplier’s bill number, date and tax details before adding items."
              src="/marketing/purchases/new-bill.17188d5e8c39.jpg"
              width={390}
              height={844}
              alt="Trade’s New bill form on a phone with supplier, bill date, supplier bill number, tax treatment and item search."
            />
          </div>
          <div className={panel}>
            <div className={sample.product}>
              <ItemPhoto item={{ photo: 'tape-pair' }} />
              <div>
                <strong>Packing tape</strong>
                <small>
                  {tape.received} rolls received at {money(tape.rate)} each
                </small>
              </div>
            </div>
            <QuantityTotal
              label="Rolls billed"
              initial={4}
              max={tape.received}
              rate={tape.rate}
              result="Bill total"
            />
          </div>
          <FeatureLink page="accounting" targetId="supplier-payments">
            Try a supplier payment
          </FeatureLink>
        </article>
        <article id="purchase-returns">
          <div className={styles.cardTitle}>
            <h3>Purchase return</h3>
          </div>
          <div className={panel}>
            <div className={sample.product}>
              <ItemPhoto item={{ photo: 'purple-notebook' }} />
              <div>
                <strong>A5 ruled notebooks</strong>
                <small>
                  {notebooks.bought} bought at {money(notebooks.rate)} each
                </small>
              </div>
            </div>
            <QuantityTotal
              label="Damaged notebooks"
              initial={2}
              max={notebooks.bought}
              rate={notebooks.rate}
              result="Claim value"
            />
          </div>
          <FeatureLink page="billing" targetId="sales-returns">
            Try a sales return
          </FeatureLink>
        </article>
      </div>
    </section>
  )
}

export function SupplierPayments() {
  const total = order.billed * order.rate
  return (
    <section className={'wrap section ' + styles.tools} id="supplier-payments">
      <div>
        <h2>Supplier payments and dues</h2>
        <dl className={styles.features}>
          <div>
            <dt>Match bills to goods received</dt>
            <dd>
              Link the bill to an earlier receipt so stock only goes up once.
            </dd>
          </div>
          <div>
            <dt>Part payments</dt>
            <dd>
              Record a cash or bank payment against a bill and check the
              balance.
            </dd>
          </div>
          <div>
            <dt>Unpaid bills and advances</dt>
            <dd>See overdue bills and available advances for each supplier.</dd>
          </div>
          <div>
            <dt>Purchase returns</dt>
            <dd>
              Track the claim until the supplier confirms the credit, then apply
              it to the bill.
            </dd>
          </div>
        </dl>
      </div>
      <div className={styles.stage} id="supplier-payments-example">
        <div className={panel}>
          <strong>{order.supplier}</strong>
          <small>Supplier bill CP-318 · PO-0048</small>
          <dl className={ui.bill}>
            <div>
              <dt>A4 copier paper</dt>
              <dd>
                {order.billed} packs × {money(order.rate)}
              </dd>
            </div>
            <div>
              <dt>Bill total</dt>
              <dd>{money(total)}</dd>
            </div>
          </dl>
          <SamplePayment
            total={total}
            receipt={order.paid}
            label="Amount paid"
          />
        </div>
      </div>
    </section>
  )
}
