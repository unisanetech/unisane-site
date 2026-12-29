import { FileText, Maximize2 } from 'lucide-react'
import { BillPreview, SaleItems } from '@/components/business/bill-preview'
import { Preview } from '@/components/business/examples'
import { ItemPhoto } from '@/components/business/item-photo'
import { money } from '@/components/business/money'
import { QuantityTotal } from '@/components/business/quantity-total'
import { SamplePayment } from '@/components/business/sample-invoice'
import {
  paymentScreen,
  printScreen,
  returnScreen,
} from '@/components/business/screens'
import { FeatureLink } from '@/components/business/sections'
import { BusinessTypes, ProductHero } from '@/components/business/showcase'
import styles from '@/components/business/showcase.module.css'
import trade from '@/components/business/trade-frame.module.css'
import ui from '@/components/business/order-examples.module.css'
import sample from '@/components/shared/sample.module.css'
import bill from './billing.module.css'

// Orchid Paper Co. is a non-GST sale. The downloadable tax invoice is a separate example.
const business = 'Orchid Paper Co.'
const buyer = 'Meera’s Gift Shop'
const invoice = 'Invoice #1042'
const bags = {
  name: 'Kraft gift bags',
  photo: 'gift-bag',
  quantity: 20,
  rate: 30,
} as const
const ribbon = {
  name: 'Satin ribbon rolls',
  photo: 'pink-ribbon',
  quantity: 4,
  rate: 75,
} as const
const lines = [bags, ribbon]
const total = lines.reduce((sum, item) => sum + item.quantity * item.rate, 0)
const received = 500
const notebookRate = 85
const panel = styles.sheet + ' ' + sample.sample

function Sale() {
  return (
    <div className={styles.scene}>
      <div className={bill.owner} aria-hidden="true" />
      <div className={bill.order} aria-hidden="true" />
      <BillPreview
        business={business}
        total={total}
        received={received}
        receivedLabel="UPI received"
      >
        <SaleItems buyer={buyer} lines={lines} />
      </BillPreview>
    </div>
  )
}

function Examples() {
  return (
    <section
      className="wrap section"
      id="how-it-works"
      aria-labelledby="trade-demo"
    >
      <h2 id="trade-demo">Try a billing example</h2>
      <div className={styles.cards + ' ' + sample.cards}>
        <article>
          <div className={styles.cardTitle}>
            <h3>GST billing</h3>
            <Preview
              title="Sample GST invoice"
              caption="See the two notebooks on the original five-item invoice, along with HSN codes, discounts and tax amounts."
              src="/marketing/billing/gst-sample.6d0c5b62cf33.webp"
              width={1075}
              height={1520}
              alt="Petal Home & Stationery tax invoice for five items totalling ₹754, including CGST and SGST."
              trigger={<Maximize2 size={16} />}
            />
          </div>
          <div className={panel}>
            <div className={sample.product}>
              <ItemPhoto item={{ photo: 'open-notebook' }} />
              <div>
                <strong>A5 ruled notebooks</strong>
                <small>{money(notebookRate)} each including GST</small>
              </div>
            </div>
            <QuantityTotal
              label="Quantity"
              initial={2}
              max={20}
              rate={notebookRate}
              result="Item total"
            />
          </div>
          <FeatureLink page="inventory" targetId="physical-count-example">
            See stock history
          </FeatureLink>
        </article>
        <article id="customer-credit">
          <div className={styles.cardTitle}>
            <h3>Customer payment</h3>
            <Preview {...paymentScreen} trigger={<Maximize2 size={16} />} />
          </div>
          <div className={panel}>
            <div className={sample.product}>
              <ItemPhoto item={{ photo: 'folded-bags' }} />
              <div>
                <strong>{buyer}</strong>
                <small>{invoice} · No GST</small>
              </div>
              <b>{money(total)}</b>
            </div>
            <SamplePayment total={total} receipt={received} />
          </div>
          <FeatureLink page="accounting" targetId="month-end-example">
            See customer receivables
          </FeatureLink>
        </article>
        <article id="sales-returns">
          <div className={styles.cardTitle}>
            <h3>Sales return</h3>
            <Preview {...returnScreen} trigger={<Maximize2 size={16} />} />
          </div>
          <div className={panel}>
            <div className={sample.product}>
              <ItemPhoto item={{ photo: 'ribbon-pair' }} />
              <div>
                <strong>{ribbon.name}</strong>
                <small>
                  {ribbon.quantity} sold at {money(ribbon.rate)} each
                </small>
              </div>
            </div>
            <QuantityTotal
              label="Rolls returned"
              initial={1}
              max={ribbon.quantity}
              rate={ribbon.rate}
              result="Return credit"
            />
          </div>
          <FeatureLink page="purchases" targetId="purchase-returns">
            Try a purchase return
          </FeatureLink>
        </article>
      </div>
    </section>
  )
}

function InvoiceFormats() {
  return (
    <section id="after-sale" className={'wrap section ' + styles.tools}>
      <div id="invoice-formats">
        <h2>Invoices and receipts</h2>
        <dl className={styles.features}>
          <div>
            <dt>
              Print or share a bill{' '}
              <Preview {...printScreen} trigger={<Maximize2 size={16} />} />
            </dt>
            <dd>
              Print a 58 mm or 80 mm thermal receipt, choose A4 or A5, or share
              a PDF.
            </dd>
          </div>
          <div>
            <dt>Cash, UPI and credit</dt>
            <dd>Split a payment or track what a customer still owes.</dd>
          </div>
          <div>
            <dt>Stock after a sale</dt>
            <dd>See the invoice behind each change in stock.</dd>
          </div>
          <div>
            <dt>Partial deliveries</dt>
            <dd>
              Bill for the cartons you send today and track what’s left to
              deliver.
            </dd>
          </div>
        </dl>
      </div>
      <div className={styles.stage} id="after-sale-example">
        <div className={styles.sheet + ' ' + ui.tool}>
          <strong>Tax invoice</strong>
          <p>Petal Home &amp; Stationery</p>
          <small>INV/2026/000101 · Walk-in customer</small>
          <dl className={bill.figures}>
            <div>
              <dt>Taxable value</dt>
              <dd>₹638.96</dd>
            </div>
            <div>
              <dt>CGST</dt>
              <dd>₹57.52</dd>
            </div>
            <div>
              <dt>SGST</dt>
              <dd>₹57.52</dd>
            </div>
            <div>
              <dt>Total</dt>
              <dd>₹754.00</dd>
            </div>
          </dl>
          <a
            className="arrow"
            href="/marketing/billing/gst-invoice.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FileText size={16} /> View invoice PDF
          </a>
        </div>
      </div>
    </section>
  )
}

export function BillingExamples() {
  return (
    <div className={trade.palette}>
      <ProductHero
        id="billing-title"
        demoId="how-it-works"
        title="GST and non-GST billing software"
        intro="Make a bill on your phone or computer. Print a receipt, share a PDF and track what’s due."
      >
        <Sale />
      </ProductHero>
      <BusinessTypes
        id="ways-to-bill"
        label="Billing software for retail, wholesale and distribution"
      />
      <Examples />
      <InvoiceFormats />
    </div>
  )
}
