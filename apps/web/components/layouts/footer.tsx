'use client'

import { createElement } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowUp } from 'lucide-react'
import { SectionButton, SectionLink } from '@/components/shared/section-button'
import { Logo } from '@/components/shared/logo'
import { CopyEmail } from '@/components/shared/copy-email'
import { BusinessLinks, RestaurantIndustries } from './company-menus'
import { RestaurantResources } from './restaurant-resources'
import {
  pos,
  restaurant,
  business,
  businessPath,
  features,
  audiences,
} from '@/lib/content/products'

export function SiteFooter() {
  const pathname = usePathname()
  const home = pathname === '/'
  const pricing = businessPath('pricing')
  return (
    <footer>
      <section
        id="contact"
        className={home ? 'wrap company-contact' : 'wide contact'}
        aria-labelledby="contact-title"
      >
        <div>
          <h2 id="contact-title">Talk to Unisane</h2>
          {!home && (
            <p>
              Tell us what you sell and how you work. We’ll help you choose.
            </p>
          )}
        </div>
        <CopyEmail />
      </section>
      {createElement(
        'unisane-footer',
        null,
        <>
          <Logo slot="logo" />
          <nav slot="product" aria-label="Products">
            {home ? (
              <SectionLink
                prefetch={false}
                href={business}
                targetId="how-it-works"
              >
                Business demo
              </SectionLink>
            ) : (
              <Link
                prefetch={false}
                href={business}
                aria-current={pathname === business ? 'page' : undefined}
              >
                Unisane Business
              </Link>
            )}
            <Link
              prefetch={false}
              href={pricing}
              aria-current={pathname === pricing ? 'page' : undefined}
            >
              Business pricing
            </Link>
            {!home && (
              <>
                <SectionButton targetId="faqs">Common questions</SectionButton>
                <a href={restaurant}>Restaurant POS</a>
              </>
            )}
          </nav>
          <nav aria-label="Business features">
            <strong>{home ? 'Business features' : 'Features'}</strong>
            <BusinessLinks pages={features} pathname={pathname} />
          </nav>
          <nav aria-label="Business types">
            <strong>Who it’s for</strong>
            <BusinessLinks pages={audiences} pathname={pathname} />
          </nav>
          {home && (
            <>
              <nav aria-label="Restaurant POS">
                <strong>Restaurant POS</strong>
                <a href={pos}>POS overview</a>
                <RestaurantIndustries />
                <a href={restaurant + '/quick-service'}>Quick service</a>
                <a href={restaurant + '/pricing'}>Restaurant pricing</a>
              </nav>
              <nav aria-label="Restaurant resources">
                <strong>Restaurant tools</strong>
                <RestaurantResources />
                <a
                  href="/marketing/home/register-photos-credits.txt"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Menu photo credits
                </a>
              </nav>
            </>
          )}
          <SectionButton slot="top" targetId="main">
            Back to top <ArrowUp size={15} aria-hidden="true" />
          </SectionButton>
        </>,
      )}
    </footer>
  )
}
