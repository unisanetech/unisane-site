import { Questions } from '@/components/business/sections'
import { pageMetadata } from '@/lib/seo/config'
import { BusinessExamples } from './business'

export const metadata = pageMetadata('business')

const questions = [
  [
    'Who is Unisane Business for?',
    'Small shops, wholesalers and distributors. You can use it on your own or with your staff.',
  ],
  [
    'Can I make bills with or without GST?',
    'Yes. You can make GST bills and bills without GST. Unisane Business updates your stock and shows what the customer owes.',
  ],
  [
    'Can I buy in cartons and sell in pieces?',
    'Yes. Enter the number of pieces in a carton. Your stock count updates whether you sell a full carton or a single piece.',
  ],
  [
    'What if a customer pays me later?',
    'Record the sale. When the customer pays, enter the amount they paid and see what they still owe.',
  ],
  [
    'Can I bring in my existing stock and customer dues?',
    'Yes. Bring in your item list, how much stock you have and what each customer owes. Check the numbers before making new bills.',
  ],
  [
    'Can my staff and I use it on our phones?',
    'Yes. You and your staff can use a browser on a phone or computer. You choose what each person can see and do.',
  ],
  [
    'How much does Unisane Business cost?',
    'Compare monthly and yearly plans on the pricing page. New subscriptions are paused. You can try the examples here without signing up.',
  ],
] as const

export default function Business() {
  return (
    <>
      <BusinessExamples />
      <Questions questions={questions} />
    </>
  )
}
