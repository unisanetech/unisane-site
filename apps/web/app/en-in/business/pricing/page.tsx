import { SectionLink } from '@/components/shared/section-button'
import { Questions } from '@/components/business/sections'
import { IndustryIcon } from '@/components/shared/industry-icon'
import { businessPath } from '@/lib/content/products'
import { pageMetadata } from '@/lib/seo/config'
import { Plans } from './plans'
import s from './pricing.module.css'

export const metadata = pageMetadata({
  title: 'Unisane Business Pricing | Billing, Inventory & Accounting Software',
  description:
    'Compare monthly and yearly prices for one business, including GST, staff, accountant access and stock locations.',
  path: businessPath('pricing'),
  image: '/images/owner.4a7f4e02f040.webp',
  alt: 'A shop owner checking an order on her phone',
})

const features = [
  {
    title: 'GST and non-GST billing',
    icon: 'outlets',
    page: 'billing',
    targetId: 'how-it-works',
  },
  {
    title: 'Buyer price lists',
    icon: 'stock',
    page: 'wholesalers',
    targetId: 'item-management',
  },
  {
    title: 'Inventory by location',
    icon: 'ledger',
    page: 'inventory',
    targetId: 'stock-by-location',
  },
  {
    title: 'Purchases and bills',
    icon: 'truck',
    page: 'purchases',
    targetId: 'how-it-works',
  },
  {
    title: 'Customer payments',
    icon: 'cash',
    page: 'distributors',
    targetId: 'shop-dues',
  },
  {
    title: 'Accounting and reports',
    icon: 'bank',
    page: 'accounting',
    targetId: 'month-end',
  },
] as const

const pricingFaqs = [
  [
    'Does my godown count as a second business?',
    'A shop and godown that share the same books count as one business with two stock locations. Both fit on Standard.',
  ],
  [
    'Does my accountant take up a staff place?',
    'Each plan includes one separate login for an accountant to read and export books, documents and reports. On Standard, the owner and two staff members can work alongside the accountant.',
  ],
  [
    'What if I keep separate books for two businesses?',
    'Each business needs its own workspace and subscription. You can access both from the same login.',
  ],
  [
    'Is there a charge for each invoice?',
    'No. Both plans cover everyday billing. The price depends on your billing period, team size and stock locations.',
  ],
  [
    'Can I try the software before subscribing?',
    <>
      Yes.{' '}
      <SectionLink
        className={s.demo}
        href={businessPath('billing')}
        targetId="how-it-works"
      >
        Try the billing software demo
      </SectionLink>{' '}
      in your browser. Change an item quantity or try a part payment without
      signing up.
    </>,
  ],
  [
    'Does the pause affect my current subscription?',
    'The pause on new subscriptions doesn’t cancel existing auto-renewals. After the plan ends, authorised users can still view and export records. No export deadline has been confirmed.',
  ],
] as const

export default function Pricing() {
  return (
    <>
      <Plans>
        <div className={s.features} id="plan-features">
          <h3>Included in both plans</h3>
          {features.map(({ page, targetId, icon, title }) => (
            <SectionLink
              key={page}
              href={businessPath(page)}
              targetId={targetId}
              prefetch={false}
            >
              <IndustryIcon name={icon} size={30} />
              {title}
            </SectionLink>
          ))}
        </div>
      </Plans>
      <Questions questions={pricingFaqs} />
    </>
  )
}
