import { Maximize2 } from 'lucide-react'
import { Preview } from '@/components/business/examples'
import { ItemPhoto } from '@/components/business/item-photo'
import {
  itemOverviewScreen,
  stockHistoryScreen,
} from '@/components/business/screens'
import trade from '@/components/business/trade-frame.module.css'
import ui from '@/components/business/order-examples.module.css'
import sample from '@/components/shared/sample.module.css'
import { FeatureLink, Questions } from '@/components/business/sections'
import { ProductHero, BusinessTypes } from '@/components/business/showcase'
import styles from '@/components/business/showcase.module.css'
import stock from './inventory.module.css'
import { businessPath } from '@/lib/content/products'
import { pageMetadata } from '@/lib/seo/config'
import { Items } from './items'
import { StockByLocation, StockAlerts, StockTransfer } from './inventory'
import { notebooks, pieces, screens } from './stock'

export const metadata = pageMetadata({
  title:
    'Inventory Management Software for Small Businesses | Unisane Business',
  description:
    'Track items and stock across your shop and godown. Find low-stock items, import your item list and see how deliveries and sales change what’s on hand.',
  path: businessPath('inventory'),
  image: '/images/inventory.97f67be23563.webp',
  alt: 'A shopkeeper checks a delivery slip against a carton of notebooks.',
})

const questions = [
  [
    'Can I import my items from Excel?',
    'Yes. Save a UTF-8 CSV with item names, codes, units and any barcodes. Review the rows, then import your items and add prices and opening stock.',
  ],
  [
    'Can a small business track inventory for just one shop?',
    'Yes. Start with one shop. Add another shop or a godown when you need separate stock levels.',
  ],
  [
    'Does billing update my shop’s stock?',
    'Yes. For a counter sale, issuing the bill deducts the items you hand over. You can see the sale in the item’s stock history and export the history as a CSV.',
  ],
  [
    'What if a supplier sends the bill first?',
    'Record the supplier bill now and the goods receipt when the delivery arrives.',
  ],
  [
    'Does saving a stock count change my inventory?',
    'No. Stock changes only when someone with approval access reviews and approves the count.',
  ],
  [
    'How much does Unisane Business cost?',
    'These examples are free to try. A workspace for your own business requires a paid plan. New subscriptions are paused.',
  ],
] as const

const panel = styles.sheet + ' ' + sample.sample

function StockExamples() {
  return (
    <section
      id="track-stock"
      className="wrap section"
      aria-labelledby="stock-examples"
    >
      <h2 id="stock-examples">Try a stock check</h2>
      <div className={styles.cards + ' ' + sample.cards}>
        <article id="stock-by-location">
          <div className={styles.cardTitle}>
            <h3>Stock by location</h3>
            <Preview
              {...itemOverviewScreen}
              trigger={<Maximize2 size={16} />}
            />
          </div>
          <div className={panel}>
            <StockByLocation />
          </div>
          <FeatureLink page="retail" targetId="shop-stock">
            See stock after a sale
          </FeatureLink>
        </article>
        <article id="stock-reorder">
          <div className={styles.cardTitle}>
            <h3>Low stock alerts</h3>
          </div>
          <div className={panel}>
            <StockAlerts />
          </div>
          <FeatureLink page="purchases" targetId="goods-receipts">
            Try receiving stock
          </FeatureLink>
        </article>
        <article id="incoming-stock">
          <div className={styles.cardTitle}>
            <h3>Stock transfers</h3>
          </div>
          <div className={panel}>
            <StockTransfer />
          </div>
          <FeatureLink page="distributors" targetId="godown-transfers">
            See godown transfers
          </FeatureLink>
        </article>
      </div>
    </section>
  )
}

function StockTools() {
  return (
    <section className={'wrap section ' + styles.tools} id="physical-count">
      <div>
        <h2>Keep stock accurate</h2>
        <dl className={styles.features}>
          <div>
            <dt>
              Import items from Excel
              <Preview {...screens.import} trigger={<Maximize2 size={16} />} />
            </dt>
            <dd>Save your list as a CSV and review it before importing.</dd>
          </div>
          <div>
            <dt>Physical stock counts</dt>
            <dd>Review differences before approving a count.</dd>
          </div>
          <div>
            <dt>Cartons and pieces</dt>
            <dd>Buy by the carton and sell loose pieces.</dd>
          </div>
          <div>
            <dt>Batches and expiry dates</dt>
            <dd>Trade blocks expired batches from sale.</dd>
          </div>
        </dl>
        <FeatureLink page="billing">Explore billing software</FeatureLink>
      </div>
      <div className={styles.stage} id="physical-count-example">
        <div className={styles.sheet + ' ' + ui.tool}>
          <Preview {...stockHistoryScreen} trigger={<Maximize2 size={16} />} />
          <strong>Stock history</strong>
          <div className={ui.product}>
            <ItemPhoto item={notebooks} />
            <span>
              {notebooks.name}
              <small>Shop · {notebooks.code}</small>
            </span>
          </div>
          <dl>
            <div>
              <dt>Opening stock</dt>
              <dd>24</dd>
            </div>
            <div>
              <dt>Stock received</dt>
              <dd>+8</dd>
            </div>
            <div>
              <dt>Sales invoice</dt>
              <dd>−20</dd>
            </div>
            <div className={stock.total}>
              <dt>On hand</dt>
              <dd>{pieces(notebooks.shop)}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}

export default function Inventory() {
  return (
    <div className={trade.palette}>
      <ProductHero
        id="inventory-title"
        demoId="track-stock"
        title="Inventory management software"
        intro="Check stock at your shop and godown. See what’s available, reserved or running low."
      >
        <Items />
      </ProductHero>
      <BusinessTypes label="Inventory software by business type" />
      <StockExamples />
      <StockTools />
      <Questions questions={questions} />
    </div>
  )
}
