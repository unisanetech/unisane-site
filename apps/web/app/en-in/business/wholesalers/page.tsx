import { Questions } from '@/components/business/sections'
import { businessPath } from '@/lib/content/products'
import { pageMetadata } from '@/lib/seo/config'
import { WholesaleExamples } from './wholesale'

export const metadata = pageMetadata({
  title: 'Billing and Inventory Software for Wholesalers | Unisane Business',
  description:
    'Bill by carton or piece at each buyer’s agreed rate. Check open orders, customer credit and supplier balances before the next wholesale sale.',
  path: businessPath('wholesalers'),
  image: '/images/packing-order.3d08071adb02.webp',
  alt: 'A garment wholesaler and a buyer checking polo shirts beside a packed carton.',
})

const questions = [
  [
    'Can two shops pay different prices for the same item?',
    'Yes. Nila Fashions pays ₹150 per T-shirt and Metro Clothing pays ₹140. Choose the buyer’s price list on each new order. Earlier bills keep their agreed rates.',
  ],
  [
    'Can I sell cartons and loose pieces from the same stock?',
    'Yes. Set how many pieces make a carton and check the rate for the unit you sell. With 24 shirts in a carton, selling two cartons and three loose shirts takes 51 pieces out of stock.',
  ],
  [
    'Can I use wholesale billing software with or without GST?',
    'Yes. Make a GST or non-GST bill, review it before issuing it, then print it or share a PDF.',
  ],
  [
    'Can I bill for part of an order?',
    'Yes. Nila Fashions orders 96 polo shirts. Deliver and invoice 72 now and leave 24 on the same order. If you deliver first and invoice later, link the bill to that delivery so stock moves only once.',
  ],
  [
    'Can I leave a bill unpaid until the customer pays?',
    'Yes. Denim House paid ₹1,500 on a ₹2,750 bill and still owes ₹1,250. Record each payment against the invoice. Export the buyer’s statement to share unpaid bills, part payments and the balance due.',
  ],
  [
    'How do I track supplier bills and stock at the godown?',
    'Record the delivery at the godown. Five cartons of 24 shirts take stock from 120 to 240 pieces. Match the delivery to the supplier’s bill and check supplier dues before paying.',
  ],
  [
    'What if a shop returns some goods?',
    'Record the return against the original sale. Check what went back into stock and any credit on the buyer’s account.',
  ],
  [
    'What do I need to bring over to Unisane Business?',
    'Start with your business details, carton sizes, opening stock and the shops you sell to. Import your item and customer spreadsheets and review them before saving.',
  ],
] as const

export default function Wholesalers() {
  return (
    <>
      <WholesaleExamples />
      <Questions questions={questions} />
    </>
  )
}
