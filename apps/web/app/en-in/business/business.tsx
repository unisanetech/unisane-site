import { Maximize2 } from 'lucide-react'
import { Preview } from '@/components/business/examples'
import { ItemPhoto } from '@/components/business/item-photo'
import { Invoice } from '@/components/business/sample-invoice'
import { FeatureLink } from '@/components/business/sections'
import { BusinessTypes, ProductHero } from '@/components/business/showcase'
import styles from '@/components/business/showcase.module.css'
import trade from '@/components/business/trade-frame.module.css'
import ui from '@/components/business/order-examples.module.css'
import sample from '@/components/shared/sample.module.css'
import { catalogue } from './day'
import { HomeScreen } from './home-screen'
import { CustomerReturn, PurchaseBill } from './trading-day'
import art from './business.module.css'

const panel = styles.sheet + ' ' + sample.sample

function Transactions() {
  return (
    <div id="how-it-works">
      <section
        id="business-features"
        className={'wrap section ' + trade.palette}
        aria-labelledby="business-features-title"
      >
        <h2 id="business-features-title">
          <span id="trading-day-title">Try a sample transaction</span>
        </h2>
        <div className={styles.cards + ' ' + sample.cards}>
          <article id="payments-and-dues">
            <div className={styles.cardTitle}>
              <h3>Customer payment</h3>
              <Preview
                trigger={<Maximize2 size={16} />}
                title="Customer payment in Trade"
                src="/marketing/business/payments-phone.b53dedcc6d2e.png"
                width={390}
                height={844}
                alt="Trade’s Payments tab on a phone showing two walk-in cash payments of ₹130 and ₹10."
                caption="Find a payment by customer name or reference and check how much came in."
              />
            </div>
            <div id="customers-and-suppliers" className={panel}>
              <Invoice />
            </div>
            <FeatureLink page="accounting">Explore accounting</FeatureLink>
          </article>
          <article id="purchase-management">
            <div className={styles.cardTitle}>
              <h3>Purchase bill</h3>
              <Preview
                trigger={<Maximize2 size={16} />}
                title="Stock received in Trade"
                src="/marketing/business/stock-movements-phone.df07c4a5c935.png"
                width={390}
                height={844}
                alt="Trade’s stock movements showing receipts of copier paper, kraft envelopes and erasers at Main store."
                caption="Check what arrived at the shop and what went out in sales."
              />
            </div>
            <div className={panel}>
              <PurchaseBill />
            </div>
            <FeatureLink page="purchases">Explore purchases</FeatureLink>
          </article>
          <article>
            <div className={styles.cardTitle}>
              <h3>Customer return</h3>
              <Preview
                trigger={<Maximize2 size={16} />}
                title="Customer return"
                src="/marketing/business/new-return-phone.eb6508a890af.png"
                width={390}
                height={844}
                alt="Trade’s New return screen on a phone showing two original invoices from 22 December."
                caption="Find the original invoice to start a customer return."
              />
            </div>
            <div className={panel}>
              <CustomerReturn />
            </div>
            <FeatureLink page="billing">Explore billing software</FeatureLink>
          </article>
        </div>
      </section>
    </div>
  )
}

function ShopStock() {
  return (
    <section className={'wrap section ' + styles.tools} id="phone-and-team">
      <div className={art.phone} id="owner-overview-title">
        <h2 id="phone-and-team-title">Check the shop from your phone</h2>
        <p>
          See what sold, which items are running low and who still owes you
          money. Choose what staff can do and share the books with your
          accountant.
        </p>
        <FeatureLink page="inventory">Explore inventory</FeatureLink>
      </div>
      <div className={styles.stage} id="inventory-management">
        <div className={styles.sheet + ' ' + ui.tool} id="item-management">
          <Preview
            trigger={<Maximize2 size={16} />}
            title="Items in Trade"
            src="/marketing/business/items-phone.c19a1be51201.png"
            width={390}
            height={844}
            alt="Trade’s phone catalogue showing sale prices, available quantities and tabs for low stock and zero on hand."
            caption="Use Low stock and Zero on hand to see which items need reordering."
          />
          <strong>Main store</strong>
          <dl className={art.list}>
            {catalogue.map((item) => (
              <div key={item.code}>
                <dt className={ui.product}>
                  <ItemPhoto item={item} />
                  <span>
                    {item.name}
                    <small>
                      {'minimum' in item
                        ? 'Minimum ' + item.minimum + ' ' + item.unit
                        : item.code}
                    </small>
                  </span>
                </dt>
                <dd
                  className={
                    'minimum' in item && item.stock < item.minimum
                      ? art.low
                      : undefined
                  }
                >
                  {item.stock} {item.unit}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}

export function BusinessExamples() {
  return (
    <>
      <div id="hero-title" className={trade.palette}>
        <ProductHero
          id="overview"
          demoId="how-it-works"
          title="Billing and inventory software for your small business"
          intro="Make GST or non-GST bills, check stock and track customer dues and supplier bills."
        >
          <HomeScreen />
        </ProductHero>
      </div>
      <div id="your-business">
        <div id="business-types-title">
          <BusinessTypes id="who" label="How do you sell?" />
        </div>
      </div>
      <Transactions />
      <ShopStock />
    </>
  )
}
