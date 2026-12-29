import { Questions } from '@/components/business/sections'
import { businessPath } from '@/lib/content/products'
import { pageMetadata } from '@/lib/seo/config'
import { BillingExamples } from './billing'

export const metadata = pageMetadata({
  title:
    'GST and Non-GST Billing Software for Small Businesses | Unisane Business',
  description:
    'Create GST and non-GST invoices for retail and wholesale sales. Print thermal receipts, share invoice PDFs, track unpaid bills and record customer payments.',
  path: businessPath('billing'),
  image: '/images/billing.5197317bf435.webp',
  alt: 'A shopkeeper works at a laptop beside a receipt printer while a customer picks out gift bags.',
})

const questions = [
  [
    'What do I need to make my first invoice?',
    'Add your business details, items and selling prices. For GST invoices, add your GST details and check each item’s HSN code and tax rate.',
  ],
  [
    'Do I have to save every buyer as a customer?',
    'No. Use a walk-in sale at the counter. Save the customer when you sell on credit or take a part payment.',
  ],
  [
    'Can I use wholesale prices?',
    'Yes. Use the rate you quoted to each shop and bill by the carton or the piece.',
  ],
  [
    'Can I find items by barcode and give discounts?',
    'Yes. Search by name, item code or barcode. Take a percentage or a fixed rupee amount off an item.',
  ],
  [
    'Can I finish a bill later?',
    'Yes. Save a draft and reopen it from Invoice drafts. Saving a draft leaves stock and payments unchanged.',
  ],
  [
    'Do I need an internet connection to bill?',
    'Yes. If the connection drops while issuing a bill, check Sales invoices after reconnecting before trying again.',
  ],
  [
    'Can I reprint a thermal receipt or share an invoice?',
    'Yes. Open the bill in Sales invoices. Print a 58 mm or 80 mm thermal receipt, choose A4 or A5, download a PDF or share a link.',
  ],
  [
    'Can I try billing without signing up?',
    'Yes. Change a quantity, try a part payment or check a return credit. Your changes stay on this page.',
  ],
  [
    'How much does Unisane Business cost?',
    'The examples are free. Billing for your own business requires a paid plan. New subscriptions are paused.',
  ],
] as const

export default function Billing() {
  return (
    <>
      <BillingExamples />
      <Questions questions={questions} />
    </>
  )
}
