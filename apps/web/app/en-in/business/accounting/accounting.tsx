import { Maximize2 } from 'lucide-react'
import { BusinessTypes, ProductHero } from '@/components/business/showcase'
import { ItemPhoto } from '@/components/business/item-photo'
import { Preview } from '@/components/business/examples'
import { money } from '@/components/business/money'
import { SamplePayment } from '@/components/business/sample-invoice'
import { FeatureLink } from '@/components/business/sections'
import { ProductPreview } from '@/components/shared/product-preview'
import styles from '@/components/business/showcase.module.css'
import trade from '@/components/business/trade-frame.module.css'
import tools from '@/components/business/order-examples.module.css'
import sample from '@/components/shared/sample.module.css'
import { ShopExpense } from './shop-expense'
import {
  sale,
  cost,
  rent,
  profit,
  bank,
  collected,
  paid,
  newStock,
  receivables,
  assets,
} from './october'
import ui from './accounting.module.css'

const business = 'Maple Stationery'
const panel = styles.sheet + ' ' + sample.sample
const accounts = [
  { name: 'Sales', code: '4000', amount: sale },
  { name: 'Cost of goods sold', code: '5000', amount: cost },
  { name: 'Shop rent', code: '5100', amount: rent },
]

function ProfitAndLoss() {
  return (
    <div className={styles.scene}>
      <div className={ui.owner} aria-hidden="true" />
      <div className={ui.books} aria-hidden="true" />
      <div className={styles.preview} id="profit-and-loss">
        <ProductPreview
          product="Trade"
          business={business}
          title="Profit and loss in Trade"
          caption="Maple Stationery made ₹10,000 in sales. The notebooks sold cost ₹6,500 and rent was ₹800."
          src="/marketing/accounting/october-profit-loss.0b90e9a5f97f.jpg"
          width={960}
          height={447}
          alt="October draft profit and loss statement in Trade showing ₹10,000 income, ₹7,300 expenses and ₹2,700 profit."
        >
          <div className={ui.heading}>
            <div>
              <strong>Profit and loss</strong>
              <small>Ledger · 1–31 Oct 2026</small>
            </div>
            <span>Draft</span>
          </div>
          <dl className={ui.statement}>
            {accounts.map(({ name, code, amount }) => (
              <div key={code}>
                <dt>
                  {name} <span>· {code}</span>
                </dt>
                <dd>{money(amount)}</dd>
              </div>
            ))}
            <div className={ui.result}>
              <dt>October profit</dt>
              <dd>{money(profit)}</dd>
            </div>
          </dl>
        </ProductPreview>
      </div>
    </div>
  )
}

function Entries() {
  return (
    <section
      className="wrap section"
      id="how-it-works"
      aria-labelledby="trade-demo"
    >
      <h2 id="trade-demo">Try an accounting example</h2>
      <div className={styles.cards + ' ' + sample.cards} id="daily-books">
        <article id="customer-payments">
          <div className={styles.cardTitle}>
            <h3>Customer payment</h3>
            <Preview
              title="Customer payment in Trade"
              trigger={<Maximize2 size={16} />}
              caption="Open a receipt in Cash & Bank to see which invoice the payment covered."
              src="/marketing/accounting/receipt.affb36112509.webp"
              width={1440}
              height={900}
              alt="Trade’s Activity tab shows a ₹130 payment applied to invoice INV/2026/000002."
            />
          </div>
          <div className={panel}>
            <div className={sample.product}>
              <ItemPhoto item={{ photo: 'spiral-notebook' }} />
              <div>
                <strong>Ivy School</strong>
                <small>Invoice 014 · 10 Oct</small>
              </div>
              <b>{money(sale)}</b>
            </div>
            <SamplePayment total={sale} receipt={collected} />
          </div>
          <FeatureLink page="billing" targetId="after-sale-example">
            See a sample invoice
          </FeatureLink>
        </article>
        <article id="supplier-payments">
          <div className={styles.cardTitle}>
            <h3>Supplier payment</h3>
            <Preview
              title="Pay a supplier in Trade"
              trigger={<Maximize2 size={16} />}
              caption="Choose Pay supplier under New entry, then apply the payment to the supplier bill."
              src="/marketing/accounting/new-entry.7ea93ccc9ff4.webp"
              width={820}
              height={1024}
              alt="Trade’s New entry menu in Cash & Bank with the Pay supplier option."
            />
          </div>
          <div className={panel}>
            <div className={sample.product}>
              <ItemPhoto item={{ photo: 'notebook-box' }} />
              <div>
                <strong>Fern Paper Co.</strong>
                <small>Bill 081 · 23 Oct</small>
              </div>
              <b>{money(newStock)}</b>
            </div>
            <SamplePayment
              total={newStock}
              receipt={paid}
              label="Amount paid"
            />
          </div>
          <FeatureLink page="purchases" targetId="supplier-bills">
            Try a supplier bill
          </FeatureLink>
        </article>
        <article id="shop-expenses">
          <div className={styles.cardTitle}>
            <h3>Shop expenses</h3>
            <Preview
              title="New expense in Trade"
              trigger={<Maximize2 size={16} />}
              caption="Choose an expense category and the account you paid from. Enter the amount and date."
              src="/marketing/accounting/new-expense.10d15858af71.webp"
              width={820}
              height={1024}
              alt="Trade’s New expense form with fields for expense category, payee, account, amount and date."
            />
          </div>
          <div className={panel}>
            <div className={sample.product}>
              <ItemPhoto item={{ photo: 'shop-keys' }} />
              <div>
                <strong>Shop rent</strong>
                <small>Profit before rent</small>
              </div>
              <b>{money(sale - cost)}</b>
            </div>
            <ShopExpense />
          </div>
          <FeatureLink page="accounting" targetId="profit-and-loss">
            See a sample profit report
          </FeatureLink>
        </article>
      </div>
    </section>
  )
}

function MonthEnd() {
  return (
    <section className={'wrap section ' + styles.tools} id="month-end">
      <div>
        <h2>Month-end accounts</h2>
        <dl className={styles.features}>
          <div>
            <dt>Bank reconciliation</dt>
            <dd>
              Match each bank transfer to the payment already in your books.
            </dd>
          </div>
          <div>
            <dt>
              Cash count
              <Preview
                title="Cash drawer in Trade"
                trigger={<Maximize2 size={16} />}
                caption="Open Count cash beside the drawer to check the notes and coins in the till."
                src="/marketing/accounting/cash-accounts.3ca2d1d1692d.webp"
                width={1440}
                height={900}
                alt="Trade’s Cash & Bank accounts with a cash drawer, Count cash and two recent payments."
              />
            </dt>
            <dd>Compare the cash in your till with the expected balance.</dd>
          </div>
          <div>
            <dt>Ledger and trial balance</dt>
            <dd>Trace a balance back to its journal entries.</dd>
          </div>
          <div>
            <dt>Accountant pack</dt>
            <dd>
              After closing the month, share your financial statements as a
              printable report or CSV.
            </dd>
          </div>
        </dl>
        <FeatureLink page="inventory" targetId="physical-count-example">
          See stock history
        </FeatureLink>
      </div>
      <div className={styles.stage} id="month-end-example">
        <div className={styles.sheet + ' ' + tools.tool} id="balance-sheet">
          <Preview
            title="Balance sheet in Trade"
            trigger={<Maximize2 size={16} />}
            caption="Maple Stationery’s assets include money in the bank, unpaid customer invoices and stock on hand."
            src="/marketing/accounting/october-balance-sheet.9c87a4ea0c5e.jpg"
            width={960}
            height={925}
            alt="Draft balance sheet at 31 October with ₹11,000 in assets, ₹1,800 in supplier payables, ₹6,500 in capital and ₹2,700 in profit."
          />
          <strong>Balance sheet</strong>
          <small>{business} · 31 Oct 2026</small>
          <dl>
            <div>
              <dt>Bank balance</dt>
              <dd>{money(bank)}</dd>
            </div>
            <div>
              <dt>Customer receivables</dt>
              <dd>{money(receivables)}</dd>
            </div>
            <div>
              <dt>Stock on hand</dt>
              <dd>{money(newStock)}</dd>
            </div>
            <div className={ui.assets}>
              <dt>Total assets</dt>
              <dd>{money(assets)}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}

export function AccountingExamples() {
  return (
    <div className={trade.palette}>
      <ProductHero
        id="accounting-title"
        demoId="how-it-works"
        title="Small business accounting software"
        intro="Track payments and shop expenses. Check your bank balance and monthly profit."
      >
        <ProfitAndLoss />
      </ProductHero>
      <BusinessTypes label="Accounting software by business type" />
      <Entries />
      <MonthEnd />
    </div>
  )
}
