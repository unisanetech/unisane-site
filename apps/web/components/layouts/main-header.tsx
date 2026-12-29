'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { createElement } from 'react'
import {
  SectionButton,
  useSectionNavigation,
} from '@/components/shared/section-button'
import { Logo } from '@/components/shared/logo'
import { BusinessLinks, RestaurantIndustries } from './company-menus'
import {
  audiences,
  business,
  businessPath,
  features,
} from '@/lib/content/products'

export function SiteHeader() {
  const pathname = usePathname()
  const inBusiness = pathname.startsWith(business)
  const pricing = businessPath('pricing')
  useSectionNavigation(pathname)

  return (
    <header className="unisane-bar">
      <nav aria-label="Main">
        {createElement(
          'unisane-header',
          { key: pathname, product: inBusiness ? 'Business' : undefined },
          <>
            <Logo slot="logo" />
            {inBusiness && (
              <details name="navigation">
                <summary>Features</summary>
                <div>
                  <BusinessLinks pages={features} pathname={pathname} />
                </div>
              </details>
            )}
            <details name="navigation">
              <summary>Who it’s for</summary>
              <div>
                {!inBusiness && <RestaurantIndustries />}
                <BusinessLinks pages={audiences} pathname={pathname} />
              </div>
            </details>
            {inBusiness && (
              <Link
                href={pricing}
                prefetch={false}
                aria-current={pathname === pricing ? 'page' : undefined}
              >
                Pricing
              </Link>
            )}
            <SectionButton className="nav-action nav-cta" targetId="contact">
              Contact us
            </SectionButton>
          </>,
        )}
      </nav>
    </header>
  )
}
