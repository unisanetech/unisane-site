import { Maximize2 } from 'lucide-react'
import { ConfirmedOrder } from '@/components/business/confirmed-order'
import { Preview } from '@/components/business/examples'
import { ItemPhoto } from '@/components/business/item-photo'
import { money } from '@/components/business/money'
import {
  QuantityTotal,
  RemainingStock,
} from '@/components/business/quantity-total'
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
import art from './distributors.module.css'

const panel = styles.sheet + ' ' + sample.sample
const order = {
  shop: 'Park Road Stores',
  ordered: 15,
  sent: 10,
  invoiced: 10,
  rate: 360,
  paid: 2000,
}
const parkDue = order.invoiced * order.rate - order.paid
const marketBill = 2160
const bhujiaRate = 360
const onHand = 14

function Dispatch() {
  return (
    <div className={styles.scene} id="dispatch-heading">
      <div className={art.owner} aria-hidden="true" />
      <div className={art.truck} aria-hidden="true" />
      <div className={styles.preview} id="trading-day-title">
        <ProductPreview
          product="Trade"
          business="Deccan Snacks"
          title="Sales order in Trade"
          caption="Park Road Stores ordered 15 cartons. Ten have been sent and invoiced for ₹3,600. Five remain on the same order."
          src="/marketing/distributors/sales.1076c198393c.jpg"
          width={1052}
          height={354}
          alt="Confirmed sales order HV-031 for 15 boxes of potato chips at ₹360 each, with 10 sent, 10 invoiced and 5 remaining."
        >
          <ConfirmedOrder
            party={order.shop}
            reference="Sales order · HV-031"
            photo="chips"
            item="Potato chips"
            detail={order.ordered + ' cartons × ' + money(order.rate)}
            label="Order value"
            value={money(order.ordered * order.rate)}
          />
          <dl className={styles.totals + ' ' + art.cartons}>
            <div>
              <dt>Sent</dt>
              <dd>{order.sent} cartons</dd>
            </div>
            <div>
              <dt>Invoiced</dt>
              <dd>{order.invoiced} cartons</dd>
            </div>
            <div>
              <dt>Remaining</dt>
              <dd>{order.ordered - order.sent} cartons</dd>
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
        <span id="trade-demo">Try a distribution example</span>
      </h2>
      <div id="business-features" className={styles.cards + ' ' + sample.cards}>
        <article id="dispatch-billing">
          <div className={styles.cardTitle}>
            <h3>Dispatch billing</h3>
            <Preview
              title="Shop bill in Trade"
              caption="Lakeview Canteen paid ₹2,880 by UPI for eight cartons of aloo bhujia."
              src="/marketing/distributors/invoice.821ebc42637a.jpg"
              width={870}
              height={596}
              alt="Trade receipt for Lakeview Canteen showing eight boxes of aloo bhujia at ₹360 each, paid in full."
              trigger={<Maximize2 size={16} />}
            />
          </div>
          <div className={panel}>
            <div className={sample.product}>
              <ItemPhoto item={{ photo: 'bhujia' }} />
              <div>
                <strong>Aloo bhujia</strong>
                <small>{money(bhujiaRate)} per carton</small>
              </div>
            </div>
            <QuantityTotal
              label="Cartons sent"
              initial={8}
              max={20}
              rate={bhujiaRate}
              result="Bill total"
            />
          </div>
          <FeatureLink page="billing" targetId="after-sale-example">
            See a tax invoice
          </FeatureLink>
        </article>
        <article id="godown-stock">
          <div className={styles.cardTitle} id="inventory-management">
            <h3>Godown stock</h3>
            <Preview
              title="Godown stock in Trade"
              caption="Main godown has 14 cartons of roasted peanuts. Five are reserved for shop orders, leaving nine available."
              src="/marketing/distributors/stock.d5a2ecc16227.jpg"
              width={836}
              height={395}
              alt="Roasted peanuts in Trade with nine boxes available in Main godown and eight in East godown."
              trigger={<Maximize2 size={16} />}
            />
          </div>
          <div className={panel} id="item-management">
            <div className={sample.product}>
              <ItemPhoto item={{ photo: 'peanuts' }} />
              <div>
                <strong>Roasted peanuts</strong>
                <small>{onHand} cartons on hand</small>
              </div>
            </div>
            <RemainingStock
              label="Cartons reserved"
              initial={5}
              opening={onHand}
              result="Available"
              unit="carton"
            />
          </div>
          <FeatureLink page="inventory" targetId="stock-by-location">
            Check stock by location
          </FeatureLink>
        </article>
        <article id="shop-dues">
          <div className={styles.cardTitle} id="payments-and-dues">
            <h3>Shop dues</h3>
            <Preview
              title="Shop account in Trade"
              caption="Market Corner owes ₹2,160 before collection. Open the customer statement or record a payment against the bill."
              src="/marketing/distributors/account.37c25324f670.jpg"
              width={830}
              height={332}
              alt="Market Corner customer account with ₹2,160 outstanding on invoice INV-033."
              trigger={<Maximize2 size={16} />}
            />
          </div>
          <div className={panel} id="customers-and-suppliers">
            <div className={sample.product}>
              <ItemPhoto item={{ photo: 'popcorn' }} />
              <div>
                <strong>Market Corner</strong>
                <small>6 cartons of popcorn</small>
              </div>
              <b>{money(marketBill)}</b>
            </div>
            <SamplePayment total={marketBill} receipt={1000} initial={0} />
          </div>
          <FeatureLink page="accounting" targetId="month-end-example">
            See customer receivables
          </FeatureLink>
        </article>
      </div>
    </section>
  )
}

function Collections() {
  return (
    <section
      className={'wrap section ' + styles.tools}
      id="purchase-management"
      aria-labelledby="run-title"
    >
      <div>
        <h2 id="run-title">Before the next run</h2>
        <dl className={styles.features}>
          <div>
            <dt>
              Delivery updates
              <Preview
                title="Dispatch details in Trade"
                caption="Ten cartons left for Park Road Stores with Ravi Kumar. The delivery note links the dispatch to invoice INV-031."
                src="/marketing/distributors/goods.5719bf311c0f.jpg"
                width={878}
                height={544}
                alt="Delivery note DN-031 with dispatch reference DSP-031, carrier, status and an option to update delivery."
                trigger={<Maximize2 size={16} />}
              />
            </dt>
            <dd>
              Record who took delivery or why a drop failed. Update the same
              dispatch when you try again.
            </dd>
          </div>
          <div>
            <dt>
              <FeatureLink page="purchases" targetId="supplier-bills">
                Supplier bills
              </FeatureLink>
            </dt>
            <dd>
              Match each supplier bill to the cartons received at the godown.
            </dd>
          </div>
          <div id="godown-transfers">
            <dt>
              Godown transfers
              <Preview
                title="Godown transfer in Trade"
                caption="Main godown sent six cartons. East godown received two. Recording three more leaves one in transit."
                src="/marketing/distributors/transfer.f0a7ec70de70.jpg"
                width={746}
                height={377}
                alt="Trade transfer from Main to East godown showing two boxes received and three more ready to record."
                trigger={<Maximize2 size={16} />}
              />
            </dt>
            <dd>
              Check what reached the other godown and what’s still in transit.
            </dd>
          </div>
          <div>
            <dt>Shop returns</dt>
            <dd>
              Link returned items to the original bill and check the credit on
              the shop’s account.
            </dd>
          </div>
        </dl>
      </div>
      <div className={styles.stage} id="purchase-management-example">
        <div className={styles.sheet + ' ' + ui.tool}>
          <Preview
            title="Customer dues in Trade"
            caption="Only two shops have unpaid bills. Park Road Stores has paid ₹2,000 of ₹3,600. Market Corner still owes the full amount."
            src="/marketing/distributors/collections.063246eed11c.jpg"
            width={560}
            height={290}
            alt="Trade lists ₹1,600 due from Park Road Stores and ₹2,160 from Market Corner with a payment action for each."
            trigger={<Maximize2 size={16} />}
          />
          <strong>Collection run</strong>
          <small>3 shops · Opening balances</small>
          <dl>
            <div>
              <dt>{order.shop}</dt>
              <dd>{money(parkDue)}</dd>
            </div>
            <div>
              <dt>Lakeview Canteen</dt>
              <dd>Paid in full</dd>
            </div>
            <div>
              <dt>Market Corner</dt>
              <dd>{money(marketBill)}</dd>
            </div>
            <div>
              <dt>To collect</dt>
              <dd>{money(parkDue + marketBill)}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}

export function DistributorExamples() {
  return (
    <div className={trade.palette}>
      <ProductHero
        id="overview"
        demoId="how-it-works"
        title="Billing and inventory software for distributors"
        intro="Bill each shop for the cartons you send. Check godown stock, open orders and unpaid bills before the next run."
      >
        <Dispatch />
      </ProductHero>
      <nav
        id="sales-management"
        className={'wrap industries ' + styles.audiences}
        aria-label="Distribution examples"
      >
        <SectionButton targetId="dispatch-billing">
          <IndustryIcon name="truck" size={46} />
          Dispatches
        </SectionButton>
        <SectionButton targetId="godown-stock">
          <IndustryIcon name="stock" size={46} />
          Godown stock
        </SectionButton>
        <SectionButton targetId="shop-dues">
          <IndustryIcon name="cash" size={46} />
          Shop dues
        </SectionButton>
      </nav>
      <Examples />
      <Collections />
    </div>
  )
}
