import { Questions } from '@/components/business/sections'
import { businessPath } from '@/lib/content/products'
import { pageMetadata } from '@/lib/seo/config'
import { RetailExamples } from './retail'

export const metadata = pageMetadata({
  title: 'Billing and Inventory Software for Retail Shops | Unisane Business',
  description:
    'Make GST or non-GST counter bills, update shelf stock as you sell, and find a regular customer’s unpaid balance before their next purchase.',
  path: businessPath('retail'),
  image: '/images/retail.c7ab73dd218c.webp',
  alt: 'A grocer scanning a packet for a customer at a neighbourhood mini-mart.',
})

const questions = [
  [
    'How do I set up billing for my existing retail shop?',
    'Add your shop details and selling location. Import your item spreadsheet as a CSV or enter names, sizes, brands and prices yourself. Count your opening stock before the first sale.',
  ],
  [
    'Can I make GST and non-GST bills at the counter?',
    'Yes. Choose the bill type your shop uses. Find items by name or code and check the quantities and prices. A walk-in customer can pay in full. Select a saved customer to leave part or all of the bill on credit.',
  ],
  [
    'Can I use Unisane Business on my phone and computer?',
    'Yes. Sign in to the same shop in your browser on either device.',
  ],
  [
    'Will the bill fit my shop printer?',
    'Choose 58 mm or 80 mm receipt paper, or an A4 or A5 sheet. Check the print preview or download a PDF to share with your customer.',
  ],
  [
    'How do I check shelf stock before reordering?',
    'Compare the quantity on hand with your shelf count. Check recent sales, deliveries and returns before adjusting any difference.',
  ],
  [
    'What if I pay my supplier next week?',
    'Record the goods when they arrive and match the supplier bill to the delivery. Enter any goods you send back as a supplier return. Record the payment against the bill when you pay.',
  ],
  [
    'Can I bill if the internet goes down?',
    'You need an internet connection to issue a bill. Reconnect and check your bills before trying again.',
  ],
  [
    'How much does Unisane Business cost for my shop?',
    'You can try the examples here without signing up. Compare plans to see what a paid workspace would cost. New subscriptions are paused.',
  ],
] as const

export default function Retail() {
  return (
    <>
      <RetailExamples />
      <div id="retail-setup">
        <Questions questions={questions} />
      </div>
    </>
  )
}
