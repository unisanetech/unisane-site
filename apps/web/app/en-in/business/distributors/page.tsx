import { Questions } from '@/components/business/sections'
import { businessPath } from '@/lib/content/products'
import { pageMetadata } from '@/lib/seo/config'
import { DistributorExamples } from './distributors'

export const metadata = pageMetadata({
  title: 'Billing and Inventory Software for Distributors | Unisane Business',
  description:
    'Check godown stock against shop orders, bill for cartons dispatched, and track part deliveries and unpaid bills before your next collection run.',
  path: businessPath('distributors'),
  image: '/images/distribution.7e28c51bdf5e.webp',
  alt: 'A snack distributor checking an order as cartons are loaded for delivery.',
})

const questions = [
  [
    'Can distributor billing software use a different price for each shop?',
    'Yes. Set up the items and pack sizes you supply. Choose each shop’s price list when you take its order so the bill uses the agreed rate.',
  ],
  [
    'Do I need a new order for the cartons I send later?',
    'No. Park Road Stores orders 15 cartons of potato chips. Dispatch 10 at ₹360 each and invoice ₹3,600. The other 5 stay on order HV-031 for the next delivery.',
  ],
  [
    'How do I check which godown can supply a shop?',
    'Compare stock at each location with open orders. Main godown has 14 cartons of roasted peanuts. With 5 reserved, 9 are available for new orders. Record any transfers between godowns.',
  ],
  [
    'Can I track a delivery after dispatch?',
    'Yes. Record the carrier and dispatch reference. When the shop takes delivery, record who received it. If delivery fails, save the reason and update the same dispatch after the next attempt.',
  ],
  [
    'How do I plan my next collection run?',
    'Check each shop’s contact details, unpaid bills and payment history. Open a customer statement for the dates you need. In the example, Park Road Stores has paid ₹2,000 and owes ₹1,600. Lakeview Canteen has paid in full. Market Corner owes ₹2,160.',
  ],
  [
    'How do I record purchases at the godown?',
    'Place the order with your supplier and enter the cartons that arrive at each godown. Match the supplier bill to the goods received.',
  ],
  [
    'What if a shop sends goods back?',
    'Find the original bill and record the items returned. Check what went back into stock and how the credit affects the shop’s balance.',
  ],
  [
    'Can I check orders from my phone?',
    'Yes. Sign in to Unisane Business from a browser on your phone or computer. You need an internet connection to issue a bill.',
  ],
  [
    'How much does it cost for my business?',
    'Compare plans on the pricing page. New subscriptions are paused. You can try the dispatch and payment examples here without signing up.',
  ],
] as const

export default function Distributors() {
  return (
    <>
      <DistributorExamples />
      <Questions questions={questions} />
    </>
  )
}
