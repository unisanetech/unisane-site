import { Questions } from '@/components/business/sections'
import { ProductHero, BusinessTypes } from '@/components/business/showcase'
import trade from '@/components/business/trade-frame.module.css'
import { businessPath } from '@/lib/content/products'
import { pageMetadata } from '@/lib/seo/config'
import { PurchaseOrder, PurchaseExamples, SupplierPayments } from './purchases'

export const metadata = pageMetadata({
  title: 'Purchase Management Software for Small Businesses | Unisane Business',
  description:
    'Create purchase orders, record partial deliveries and match supplier bills to goods received. Track part payments, unpaid bills and purchase returns in Unisane Business.',
  path: businessPath('purchases'),
  image: '/images/wholesale.fe09289d1096.webp',
  alt: 'A wholesaler inspects a delivery while a worker checks the stock list in a storeroom.',
})

const questions = [
  [
    'Can small businesses record purchases without a purchase order?',
    'Yes. Start with the supplier’s bill. Receive the items now, link an earlier goods receipt or record the delivery later.',
  ],
  [
    'What details do I need from the supplier’s bill?',
    'Have the supplier name, bill number and date handy. Enter the items, quantities and rates, then check the place of supply, tax and total against the bill.',
  ],
  [
    'Does creating a purchase order increase my stock?',
    'An order records what you expect. Record the goods received at the shop or godown to update its stock.',
  ],
  [
    'What if I get a partial delivery?',
    'Record just the items that arrived. When the supplier bills you, match those items to their goods receipt so you don’t count the same stock twice.',
  ],
  [
    'Can I record a part payment?',
    'Yes. Open the bill, enter the amount you paid and choose the cash or bank account it came from. The unpaid amount stays on the bill.',
  ],
  [
    'Where can I check supplier advances?',
    'Open the supplier’s account to check the available advance, unpaid bills and overdue amount before you pay.',
  ],
  [
    'How do I handle a purchase return?',
    'Open the original bill, choose the items and location, and enter the reason for return. Track the claim until the supplier confirms a credit. You can keep the credit available or apply it to the original bill.',
  ],
  [
    'Can I try purchase management before paying?',
    'Yes. Try the goods receipt, supplier bill, purchase return and payment examples on this page. A workspace for your own business requires a paid plan. New subscriptions are paused.',
  ],
] as const

export default function Purchases() {
  return (
    <div className={trade.palette}>
      <ProductHero
        id="purchase-title"
        demoId="how-it-works"
        title="Purchase management software"
        intro="Track purchase orders, match deliveries to supplier bills and see what you still owe."
      >
        <PurchaseOrder />
      </ProductHero>
      <BusinessTypes label="Purchase management software by business type" />
      <PurchaseExamples />
      <SupplierPayments />
      <Questions questions={questions} />
    </div>
  )
}
