import { Maximize2 } from 'lucide-react'
import { ConfirmedOrder } from '@/components/business/confirmed-order'
import { Preview } from '@/components/business/examples'
import { ItemPhoto } from '@/components/business/item-photo'
import { money } from '@/components/business/money'
import { SamplePayment } from '@/components/business/sample-invoice'
import { FeatureLink } from '@/components/business/sections'
import { ProductHero } from '@/components/business/showcase'
import { IndustryIcon } from '@/components/shared/industry-icon'
import { ProductPreview } from '@/components/shared/product-preview'
import { SectionButton } from '@/components/shared/section-button'
import styles from '@/components/business/showcase.module.css'
import trade from '@/components/business/trade-frame.module.css'
import ui from '@/components/business/order-examples.module.css'
import sample from '@/components/shared/sample.module.css'
import { BuyerPrices, GodownStock } from './examples'
import art from './wholesale.module.css'

// The confirmed rate applies to SO-0147. The price list example is a separate quote.
const order = {
  buyer: 'Nila Fashions',
  reference: 'SO-0147',
  ordered: 96,
  delivered: 72,
  invoiced: 72,
  rate: 250,
  received: 12000,
}
const bill = order.invoiced * order.rate
const jeansTotal = 2750
const panel = styles.sheet + ' ' + sample.sample

function SalesOrder() {
  return (
    <div className={styles.scene} id="sample-order">
      <div className={art.owner} aria-hidden="true" />
      <div className={art.carton} aria-hidden="true" />
      <div className={styles.preview} id="trading-day-title">
        <ProductPreview
          product="Trade"
          business="Harbour Apparel"
          title="Sales order in Trade"
          caption="Nila Fashions ordered 96 polos at ₹250 each. The first 72 have been delivered and invoiced. Another 24 are still on order."
          src="/marketing/wholesalers/sales-order.58fa2a1496ec.jpg"
          width={1052}
          height={354}
          alt="Confirmed sales order SO-0147 for 96 navy polo shirts with 72 delivered, 72 invoiced and 24 remaining."
        >
          <ConfirmedOrder
            party={order.buyer}
            reference={'Sales order · ' + order.reference}
            photo="navy-polo"
            item="Navy polo · M"
            detail={order.ordered + ' pieces × ' + money(order.rate)}
            label="Order value"
            value={money(order.ordered * order.rate)}
          />
          <dl className={styles.totals}>
            <div>
              <dt>Delivered</dt>
              <dd>{order.delivered} pcs</dd>
            </div>
            <div>
              <dt>Invoiced</dt>
              <dd>{order.invoiced} pcs</dd>
            </div>
            <div>
              <dt>Remaining</dt>
              <dd>{order.ordered - order.delivered} pcs</dd>
            </div>
          </dl>
        </ProductPreview>
      </div>
    </div>
  )
}

function Examples() {
  return (
    <section
      className="wrap section"
      id="how-it-works"
      aria-labelledby="business-features-title"
    >
      <h2 id="business-features-title">
        <span id="trade-demo">Try a wholesale example</span>
      </h2>
      <div id="business-features" className={styles.cards + ' ' + sample.cards}>
        <article id="item-management">
          <div className={styles.cardTitle}>
            <h3>Buyer price lists</h3>
            <Preview
              title="Buyer quotation in Trade"
              caption="Nila Fashions pays ₹150 per T-shirt. Metro Clothing pays ₹140 for the same size and colour."
              src="/marketing/wholesalers/quotation.91b3bae7e834.jpg"
              width={920}
              height={354}
              alt="Draft quotation QT-0182 for Nila Fashions with 24 rust T-shirts at ₹150 per piece, totalling ₹3,600."
              trigger={<Maximize2 size={16} />}
            />
          </div>
          <div className={panel}>
            <BuyerPrices />
          </div>
          <FeatureLink page="billing" targetId="how-it-works">
            Try a billing example
          </FeatureLink>
        </article>
        <article id="incoming-stock">
          <div className={styles.cardTitle} id="purchase-management">
            <h3 id="purchase-title">Godown stock</h3>
            <Preview
              title="Godown stock in Trade"
              caption="Five cartons of 24 shirts add 120 pieces to the 120 already in the godown."
              src="/marketing/wholesalers/godown-stock.0f7a5db84d3e.jpg"
              width={834}
              height={332}
              alt="Trade item SH-BL-L with 240 blue shirts available in the main godown and none reserved."
              trigger={<Maximize2 size={16} />}
            />
          </div>
          <div className={panel} id="inventory-management">
            <GodownStock />
          </div>
          <FeatureLink page="inventory" targetId="stock-by-location">
            Check stock by location
          </FeatureLink>
        </article>
        <article id="payments-and-dues">
          <div className={styles.cardTitle}>
            <h3>Customer credit</h3>
            <Preview
              title="Buyer dues in Trade"
              caption="Denim House paid ₹1,500 on a ₹2,750 bill. The customer account shows which invoice still has ₹1,250 due."
              src="/marketing/wholesalers/buyer-dues.5222cad88a99.jpg"
              width={838}
              height={332}
              alt="Denim House customer account with ₹1,250 due on invoice INV-0291 and options to view the statement or record payment."
              trigger={<Maximize2 size={16} />}
            />
          </div>
          <div className={panel} id="customers-and-suppliers">
            <div className={sample.product}>
              <ItemPhoto item={{ photo: 'jeans' }} />
              <div>
                <strong>Denim House</strong>
                <small>5 pairs of jeans</small>
              </div>
              <b>{money(jeansTotal)}</b>
            </div>
            <SamplePayment total={jeansTotal} receipt={1500} />
          </div>
          <FeatureLink page="accounting" targetId="month-end-example">
            See customer receivables
          </FeatureLink>
        </article>
      </div>
    </section>
  )
}

function Deliveries() {
  return (
    <section
      className={'wrap section ' + styles.tools}
      id="deliveries-and-dues"
      aria-labelledby="pending-title"
    >
      <div>
        <h2 id="pending-title">Deliveries and dues</h2>
        <dl className={styles.features}>
          <div>
            <dt>
              Partial deliveries
              <Preview
                title="Delivery and invoice in Trade"
                caption="All 72 delivered shirts are on invoice INV-0286. The other 24 are still to be delivered."
                src="/marketing/wholesalers/delivery.a37f5c37c3c9.jpg"
                width={884}
                height={641}
                alt="Delivery note DN-0147 matched to invoice INV-0286 for 72 navy polo shirts."
                trigger={<Maximize2 size={16} />}
              />
            </dt>
            <dd>
              Bill for the pieces you deliver today. Keep the rest on the same
              sales order.
            </dd>
          </div>
          <div>
            <dt>
              Buyer statements
              <Preview
                title="Buyer statement in Trade"
                caption="Nila Fashions paid ₹12,000 against the first delivery. The statement shows the ₹6,000 still to collect."
                src="/marketing/wholesalers/statement.2a29e74e2265.jpg"
                width={752}
                height={343}
                alt="Trade account statement showing invoice INV-0286 for ₹18,000, a ₹12,000 payment and a ₹6,000 closing balance."
                trigger={<Maximize2 size={16} />}
              />
            </dt>
            <dd>
              Apply each payment to the right bill. Share a statement of
              invoices, payments and balances.
            </dd>
          </div>
          <div>
            <dt>
              <FeatureLink page="purchases" targetId="supplier-bills">
                Supplier bills
              </FeatureLink>
            </dt>
            <dd>
              Match incoming cartons to the supplier’s bill and check what you
              still owe.
            </dd>
          </div>
          <div>
            <dt>Sales returns</dt>
            <dd>
              Link returned pieces to the original sale and check the buyer’s
              credit.
            </dd>
          </div>
        </dl>
      </div>
      <div className={styles.stage} id="deliveries-and-dues-example">
        <div className={styles.sheet + ' ' + ui.tool}>
          <strong>{order.buyer}</strong>
          <p>Invoice INV-0286 · {order.reference}</p>
          <small>
            {order.invoiced} polos × {money(order.rate)}
          </small>
          <dl className={art.figures}>
            <div>
              <dt>Invoice total</dt>
              <dd>{money(bill)}</dd>
            </div>
            <div>
              <dt>Received</dt>
              <dd>{money(order.received)}</dd>
            </div>
            <div>
              <dt>Balance due</dt>
              <dd>{money(bill - order.received)}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}

export function WholesaleExamples() {
  return (
    <div className={trade.palette}>
      <ProductHero
        id="overview"
        demoId="how-it-works"
        title="Billing and inventory software for wholesalers"
        intro="Bill by carton or piece at each buyer’s rate. See what’s left to deliver and how much to collect."
      >
        <SalesOrder />
      </ProductHero>
      <nav
        id="sales-management"
        className={'wrap industries ' + styles.audiences}
        aria-label="Wholesale examples"
      >
        <SectionButton targetId="item-management">
          <IndustryIcon name="outlets" size={46} />
          Buyer rates
        </SectionButton>
        <SectionButton targetId="incoming-stock">
          <IndustryIcon name="stock" size={46} />
          Godown stock
        </SectionButton>
        <SectionButton targetId="deliveries-and-dues">
          <IndustryIcon name="truck" size={46} />
          Deliveries
        </SectionButton>
      </nav>
      <Examples />
      <Deliveries />
    </div>
  )
}
