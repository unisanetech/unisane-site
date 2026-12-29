import { Maximize2 } from 'lucide-react'
import { BillPreview, SaleItems } from '@/components/business/bill-preview'
import { Preview } from '@/components/business/examples'
import { ItemPhoto } from '@/components/business/item-photo'
import { money } from '@/components/business/money'
import { RemainingStock } from '@/components/business/quantity-total'
import { SamplePayment } from '@/components/business/sample-invoice'
import { FeatureLink } from '@/components/business/sections'
import { returnScreen } from '@/components/business/screens'
import { ProductHero } from '@/components/business/showcase'
import { IndustryIcon } from '@/components/shared/industry-icon'
import { SectionButton } from '@/components/shared/section-button'
import styles from '@/components/business/showcase.module.css'
import trade from '@/components/business/trade-frame.module.css'
import ui from '@/components/business/order-examples.module.css'
import sample from '@/components/shared/sample.module.css'
import { CashChange } from './examples'
import shop from './retail.module.css'

const business = 'Mango Mini Mart'
const lines = [
  { name: 'Wheat atta · 1 kg', photo: 'atta', quantity: 2, rate: 60 },
  {
    name: 'Sunflower oil · 1 L',
    photo: 'sunflower-oil',
    quantity: 1,
    rate: 150,
  },
] as const
const total = lines.reduce((sum, item) => sum + item.rate * item.quantity, 0)
const dalPacks = 18
const teaPrice = 130
const biscuitTotal = 160
const panel = styles.sheet + ' ' + sample.sample

function CounterSale() {
  return (
    <div className={styles.scene} id="counter-sale">
      <div className={shop.owner} aria-hidden="true" />
      <div className={shop.basket} aria-hidden="true" />
      <BillPreview
        business={business}
        total={total}
        received={total}
        receivedLabel="UPI received"
        screen={{
          title: 'Walk-in sale in Trade',
          caption:
            'A customer paid ₹270 by UPI. The receipt shows the stock update and the non-GST bill lists both items.',
          src: '/marketing/retail/counter-sale.5009df1e653a.jpg',
          width: 892,
          height: 671,
          alt: 'Paid in full by UPI. Two packs of atta cost ₹120 and one bottle of sunflower oil costs ₹150.',
        }}
      >
        <SaleItems buyer="Walk-in customer" lines={lines} />
      </BillPreview>
    </div>
  )
}

function ShopExamples() {
  return (
    <section
      className="wrap section"
      id="how-it-works"
      aria-labelledby="business-features-title"
    >
      <h2 id="business-features-title">
        <span id="trade-demo">Try a grocery shop example</span>
      </h2>
      <div id="business-features" className={styles.cards + ' ' + sample.cards}>
        <article id="shop-billing">
          <div className={styles.cardTitle}>
            <h3>Counter billing</h3>
            <Preview
              title="Cash payment in Trade"
              caption="On a ₹130 bill, enter ₹200 in Cash received. Trade shows ₹70 to give back."
              src="/marketing/retail/cash-change.a6e53be41af0.jpg"
              width={530}
              height={434}
              alt="Trade shows Cash drawer selected, ₹200 received for a ₹130 bill and ₹70 change to return."
              trigger={<Maximize2 size={16} />}
            />
          </div>
          <div className={panel}>
            <div className={sample.product}>
              <ItemPhoto item={{ photo: 'tea-box' }} />
              <div>
                <strong>Assam tea · 250 g</strong>
                <small>Walk-in customer</small>
              </div>
              <b>{money(teaPrice)}</b>
            </div>
            <CashChange total={teaPrice} />
          </div>
          <FeatureLink page="billing" targetId="invoice-formats">
            See receipt formats
          </FeatureLink>
        </article>
        <article id="shop-stock">
          <div className={styles.cardTitle} id="inventory-management">
            <h3>Shelf stock</h3>
            <Preview
              title="Stock by location in Trade"
              caption="After selling three packs from the shop, 15 remain on the shelf. All 40 packs in the godown are still available."
              src="/marketing/retail/shelf-stock.0f3ede0aa25a.jpg"
              width={832}
              height={395}
              alt="Toor dal in Trade, with 15 packs on hand at the shop and 40 in the godown."
              trigger={<Maximize2 size={16} />}
            />
          </div>
          <div className={panel} id="item-management">
            <div className={sample.product}>
              <ItemPhoto item={{ photo: 'toor-dal' }} />
              <div>
                <strong>Toor dal · 1 kg</strong>
                <small>Shop · {dalPacks} packs before sale</small>
              </div>
            </div>
            <RemainingStock
              label="Packs sold"
              initial={3}
              opening={dalPacks}
              result="On hand"
              unit="pack"
            />
          </div>
          <FeatureLink page="inventory" targetId="stock-reorder">
            Check low stock
          </FeatureLink>
        </article>
        <article id="payments-and-dues">
          <div className={styles.cardTitle}>
            <h3>Customer dues</h3>
            <Preview
              title="Part-paid invoice in Trade"
              caption="Asha paid ₹100 of her ₹160 bill. Open her statement or record the remaining ₹60 when she pays."
              src="/marketing/retail/customer-due.54bc8beb54fc.jpg"
              width={864}
              height={298}
              alt="Invoice issued with ₹100 received and ₹60 remaining. Trade offers Record payment and View customer statement."
              trigger={<Maximize2 size={16} />}
            />
          </div>
          <div className={panel} id="customers-and-suppliers">
            <div className={sample.product}>
              <ItemPhoto item={{ photo: 'biscuits' }} />
              <div>
                <strong>Asha Rao</strong>
                <small>4 packs of biscuits</small>
              </div>
              <b>{money(biscuitTotal)}</b>
            </div>
            <SamplePayment total={biscuitTotal} receipt={100} />
          </div>
          <FeatureLink page="accounting" targetId="month-end-example">
            See customer receivables
          </FeatureLink>
        </article>
      </div>
    </section>
  )
}

function DailySales() {
  return (
    <section id="retail-closing" className={'wrap section ' + styles.tools}>
      <div id="after-sale">
        <h2>After the sale</h2>
        <dl className={styles.features}>
          <div>
            <dt>Print or share a bill</dt>
            <dd>
              Print a 58 mm or 80 mm receipt, choose A4 or A5, or share a PDF.
            </dd>
          </div>
          <div>
            <dt>
              Customer returns
              <Preview
                {...returnScreen}
                src="/marketing/retail/return-tablet.56166de4ae01.webp"
                width={820}
                height={1024}
                trigger={<Maximize2 size={16} />}
              />
            </dt>
            <dd>
              Find the original bill and put saleable items back in stock.
              Record any refund separately.
            </dd>
          </div>
          <div id="purchase-management">
            <dt>
              <FeatureLink page="purchases" targetId="supplier-bills">
                Supplier bills
              </FeatureLink>
            </dt>
            <dd>
              Receive stock when it arrives and track what you owe the supplier.
            </dd>
          </div>
          <div>
            <dt>
              Count cash
              <Preview
                title="Cash drawer in Trade"
                caption="The drawer started with ₹500. With ₹6,410 in cash sales and no cash taken out, the count matches at ₹6,910."
                src="/marketing/retail/cash-drawer.90dafd81d13a.jpg"
                width={764}
                height={332}
                alt="Trade’s cash count shows ₹500 opening cash, ₹6,410 in, ₹0 out and a matching count of ₹6,910."
                trigger={<Maximize2 size={16} />}
              />
            </dt>
            <dd>
              Check the cash in your drawer separately from UPI payments and
              unpaid bills.
            </dd>
          </div>
        </dl>
      </div>
      <div className={styles.stage} id="retail-closing-example">
        <div className={styles.sheet + ' ' + ui.tool}>
          <strong>Daily sales</strong>
          <small>{business} · Sample day</small>
          <dl className={shop.takings}>
            <div>
              <dt>Cash received</dt>
              <dd>₹6,410</dd>
            </div>
            <div>
              <dt>UPI received</dt>
              <dd>₹4,350</dd>
            </div>
            <div>
              <dt>Balance due</dt>
              <dd>₹60</dd>
            </div>
            <div>
              <dt>Total sales</dt>
              <dd>₹10,820</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}

export function RetailExamples() {
  return (
    <div className={trade.palette}>
      <ProductHero
        id="retail-title"
        demoId="how-it-works"
        title="Billing and inventory software for retail shops"
        intro="Make GST or non-GST bills at the counter. Check shelf stock and see what regular customers owe."
      >
        <CounterSale />
      </ProductHero>
      <nav
        id="sales-management"
        className={'wrap industries ' + styles.audiences}
        aria-label="Retail shop examples"
      >
        <SectionButton targetId="shop-billing">
          <IndustryIcon name="outlets" size={46} />
          Counter billing
        </SectionButton>
        <SectionButton targetId="shop-stock">
          <IndustryIcon name="stock" size={46} />
          Shelf stock
        </SectionButton>
        <SectionButton targetId="retail-closing">
          <IndustryIcon name="cash" size={46} />
          Daily sales
        </SectionButton>
      </nav>
      <ShopExamples />
      <DailySales />
    </div>
  )
}
