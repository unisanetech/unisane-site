import { Questions } from '@/components/business/sections'
import { businessPath } from '@/lib/content/products'
import { pageMetadata } from '@/lib/seo/config'
import { AccountingExamples } from './accounting'

export const metadata = pageMetadata({
  title: 'Accounting Software for Small Businesses | Unisane Business',
  description:
    'Track shop expenses, customer and supplier balances, and reconcile bank payments. Review profit and loss and share month-end accounts with your accountant.',
  path: businessPath('accounting'),
  image: '/images/accounting.0abbc595b5dc.webp',
  alt: 'An accountant and a shop owner review a month-end statement together in the accountant’s office.',
})

const questions = [
  [
    'Why is my bank balance different from my profit?',
    'Maple Stationery sold ₹10,000 of notebooks that cost ₹6,500. After ₹800 rent, profit was ₹2,700. Ivy School paid ₹6,000. After paying Fern Paper Co. ₹1,200 and the rent, the shop had ₹4,000 in the bank.',
  ],
  [
    'Do new purchases reduce my profit straight away?',
    'The ₹3,000 of replacement notebooks are still on Maple’s shelf. They appear as inventory on the balance sheet. Their cost goes into cost of goods sold when the shop sells them.',
  ],
  [
    'How do I record shop expenses?',
    'For rent, electricity or delivery charges, choose an expense category and the cash or bank account you paid from. If you’ve already entered a supplier bill, record the payment against that bill.',
  ],
  [
    'Can I bring in my existing books?',
    'Agree a start date with your accountant. Enter the previous day’s closing figures in the opening trial balance CSV template. Check stock, unpaid bills and bank balances before activating the opening balances.',
  ],
  [
    'Why does my profit and loss report say “draft”?',
    'The draft uses entries already posted to the books. Check for missing costs and expenses with your accountant. Finish the month-end review before relying on the figures.',
  ],
  [
    'What can I share with my accountant?',
    'Once you review and close the month, download the printable accountant report or CSV. The pack includes financial statements, the trial balance, posted journals, stock, outstanding balances, the cash count and bank reconciliation.',
  ],
  [
    'Does the month-end pack file a tax return?',
    'The pack gives your accountant the statements and supporting records for review. Filing a return is a separate step.',
  ],
  [
    'Can I try the accounting software before paying?',
    'Yes. Try a payment or change the shop rent to see the result. Each example is separate and stays on this page. A workspace for your business requires a paid plan. New subscriptions are paused.',
  ],
] as const

export default function Accounting() {
  return (
    <>
      <AccountingExamples />
      <Questions questions={questions} />
    </>
  )
}
