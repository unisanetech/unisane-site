/* eslint-disable @next/next/no-img-element -- These local, content-versioned files are served directly from the static cache. */
import Link from 'next/link'
import { preload } from 'react-dom'
import { ArrowRight, ConciergeBell, Monitor } from 'lucide-react'
import { Preview } from '@/components/business/examples'
import { IndustryIcon } from '@/components/shared/industry-icon'
import {
  BusinessLinks,
  RestaurantIndustries,
} from '@/components/layouts/company-menus'
import { audiences, business, restaurant } from '@/lib/content/products'
import { pageMetadata } from '@/lib/seo/config'
import home from '@/components/home/home.module.css'

export const metadata = pageMetadata('home')

const mobileHero = '/marketing/home/bakery-small.9be28f8f4bf8.webp'
const mobileHeroMedia = '(max-width: 520px)'

function ProductScreens({
  desktop,
  phone,
}: {
  desktop: { src: string; alt: string; title: string; caption: string }
  phone: { src: string; alt: string }
}) {
  return (
    <div className={home.devices}>
      <div className={home.laptop}>
        <img
          src={desktop.src}
          alt={desktop.alt}
          width={1440}
          height={900}
          loading="lazy"
        />
      </div>
      <div className={home.phone}>
        <img
          src={phone.src}
          alt={phone.alt}
          width={390}
          height={844}
          loading="lazy"
        />
      </div>
      <Preview
        {...desktop}
        width={1440}
        height={900}
        trigger={<Monitor size={18} />}
        triggerLabel="View desktop screen"
      />
    </div>
  )
}

export default function Home() {
  preload(mobileHero, {
    as: 'image',
    media: mobileHeroMedia,
    fetchPriority: 'high',
  })

  return (
    <>
      <section className={home.hero} aria-labelledby="title">
        <div>
          <h1 id="title">
            <span>Unisane builds</span> software for <br />
            small businesses.
          </h1>
          <p>From the first order to the last payment of the day.</p>
          <nav className={home.products} aria-label="Explore products">
            <a href={restaurant}>
              <ConciergeBell size={60} strokeWidth={0.9} fill="#ffd17a" />
              Restaurant POS <ArrowRight />
            </a>
            <Link href={business} prefetch={false}>
              <IndustryIcon name="stock" size={60} />
              Unisane Business <ArrowRight />
            </Link>
          </nav>
        </div>
        <picture>
          <source media={mobileHeroMedia} srcSet={mobileHero} />
          <img
            src="/marketing/home/bakery.a39909acf119.webp"
            width={1024}
            height={1536}
            fetchPriority="high"
            alt="Bakery owner checking orders on a tablet at the counter"
          />
        </picture>
      </section>

      <section className={home.restaurant} aria-labelledby="restaurant">
        <div className={'wrap ' + home.band}>
          <div className={home.copy}>
            <h2 id="restaurant">Restaurant POS</h2>
            <p>
              Take orders at the counter or table and send them straight to the
              kitchen.
            </p>
            <nav aria-label="Restaurant POS by industry">
              <RestaurantIndustries />
            </nav>
            <a className="button" href={restaurant}>
              Explore Restaurant POS <ArrowRight size={17} />
            </a>
          </div>
          <ProductScreens
            desktop={{
              title: 'Restaurant POS',
              caption: 'Table 6 · 9 items · ₹1,195 before tax',
              src: '/marketing/home/register-desktop.1586341d7c85.webp',
              alt: 'Saffron Kitchen POS register with the photo menu and a nine-item order for Table 6 totalling ₹1,195 before tax',
            }}
            phone={{
              src: '/marketing/home/register-phone.a7fbb044312b.webp',
              alt: 'Saffron Kitchen mobile register showing the photo menu and nine items for Table 6 totalling ₹1,195 before tax',
            }}
          />
        </div>
      </section>

      <section className={home.business} aria-labelledby="business">
        <div className={'wrap ' + home.band}>
          <div className={home.copy}>
            <h2 id="business">Unisane Business</h2>
            <p>Create GST bills, check stock and track what customers owe.</p>
            <nav aria-label="Unisane Business by industry">
              <BusinessLinks pages={audiences} />
            </nav>
            <Link className="button" prefetch={false} href={business}>
              Explore Business <ArrowRight size={17} />
            </Link>
          </div>
          <ProductScreens
            desktop={{
              title: 'Unisane Business',
              caption: 'Sales invoice · ₹130 paid · ₹0 due',
              src: '/marketing/home/invoice-desktop.769b4be5bacb.webp',
              alt: 'Market Lane Stationery sales invoice in Trade with ₹130 collected and no balance due',
            }}
            phone={{
              src: '/marketing/home/invoice-phone.9cda338ccf23.webp',
              alt: 'Paid ₹130 invoice in Trade on mobile for an Indigo notepad, spiral binding and a paper sleeve',
            }}
          />
        </div>
      </section>
    </>
  )
}
