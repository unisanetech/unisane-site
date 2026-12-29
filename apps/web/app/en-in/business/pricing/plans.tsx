'use client'

import { type ReactNode, useState } from 'react'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { SectionButton, SectionLink } from '@/components/shared/section-button'
import { money } from '@/components/business/money'
import { businessPath } from '@/lib/content/products'
import hero from '@/components/business/showcase.module.css'
import {
  comparePlans,
  fullPeriodTotal,
  plus,
  standard,
  stockLocation,
  teamMember,
  type Period,
} from './offers'
import { Storefront } from './storefront'
import s from './pricing.module.css'

const price = (paise: number) => money(paise / 100)
const periods = ['monthly', 'yearly'] as const
const unit = { monthly: 'month', yearly: 'year' }

function PlanCard({ plan, period }: { plan: typeof standard; period: Period }) {
  const saving = plan.monthly * 12 - plan.yearly
  return (
    <article className={s.card} data-plan={plan.name}>
      <div className={s.top}>
        <div>
          <h2>{plan.name}</h2>
          <p>{plan.people} people, owner included</p>
          <p>{plan.locations} stock locations</p>
        </div>
        <Storefront plus={plan === plus} />
      </div>
      <div className={s.price} aria-live="polite" aria-atomic="true">
        {periods.map((term) => (
          <div key={term} hidden={period !== term}>
            <p className={s.amount}>
              <strong>{price(plan[term])}</strong> per {unit[term]} + GST
            </p>
            <p>{price(fullPeriodTotal(plan[term]).total)} including 18% GST</p>
          </div>
        ))}
        <p className={s.saving}>Yearly savings · {price(saving)} before GST</p>
      </div>
    </article>
  )
}

function Comparison({
  period,
  children,
}: {
  period: Period
  children: ReactNode
}) {
  const [person, setPerson] = useState(false)
  const [location, setLocation] = useState(false)
  const {
    people,
    locations,
    standardQuote,
    plusQuote,
    difference,
    differenceWithGst,
  } = comparePlans(period, person, location)
  const term = unit[period]
  const count = Number(person) + Number(location)
  return (
    <section
      className={'wrap section ' + s.compare}
      id="compare"
      aria-labelledby="compare-title"
    >
      <h2 id="compare-title">Compare plans</h2>
      <div className={s.comparison}>
        <div className={s.extras}>
          <h3>Standard add-ons</h3>
          <p>Choose either or both to update the total.</p>
          {[
            { extra: teamMember, checked: person, set: setPerson },
            { extra: stockLocation, checked: location, set: setLocation },
          ].map(({ extra, checked, set }) => (
            <label key={extra.label}>
              <input
                type="checkbox"
                checked={checked}
                onChange={(e) => set(e.target.checked)}
              />
              <span>
                {extra.label}
                {periods.map((cadence) => (
                  <small key={cadence} hidden={cadence !== period}>
                    {price(extra[cadence])}/{unit[cadence]} + GST{' '}
                    <span>
                      ({price(fullPeriodTotal(extra[cadence]).total)} incl. GST)
                    </span>
                  </small>
                ))}
              </span>
            </label>
          ))}
        </div>
        <div className={s.quote}>
          <table aria-label="Plan prices and capacity with selected add-ons">
            <thead>
              <tr>
                <th scope="col">Per business</th>
                <th scope="col">
                  Standard
                  <small>
                    {count
                      ? '+ ' + count + (count === 1 ? ' add-on' : ' add-ons')
                      : 'No add-ons'}
                  </small>
                </th>
                <th scope="col">Plus</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">People incl. owner</th>
                <td>{people}</td>
                <td>{plus.people}</td>
              </tr>
              <tr>
                <th scope="row">Stock locations</th>
                <td>{locations}</td>
                <td>{plus.locations}</td>
              </tr>
              <tr>
                <th scope="row">Price per {term}</th>
                <td>{price(standardQuote.base)}</td>
                <td>{price(plusQuote.base)}</td>
              </tr>
              <tr>
                <th scope="row">GST (18%)</th>
                <td>{price(standardQuote.gst)}</td>
                <td>{price(plusQuote.gst)}</td>
              </tr>
            </tbody>
            <tfoot>
              <tr>
                <th scope="row">
                  {period === 'yearly' ? 'Yearly' : 'Monthly'} total
                </th>
                <td>{price(standardQuote.total)}</td>
                <td>{price(plusQuote.total)}</td>
              </tr>
            </tfoot>
          </table>
          <p role="status" aria-atomic="true">
            <span className={s.srOnly}>
              Standard covers {people} people and {locations} locations for{' '}
              {price(standardQuote.total)} including GST.{' '}
            </span>
            Plus costs {price(difference)} more per {term} before GST (
            {price(differenceWithGst)} including GST).
          </p>
        </div>
      </div>
      {children}
    </section>
  )
}

export function Plans({ children }: { children: ReactNode }) {
  const [period, setPeriod] = useState<Period>('yearly')
  return (
    <>
      <section
        className={'wide ' + hero.hero + ' ' + s.intro}
        aria-labelledby="plans-title"
      >
        <h1 id="plans-title">Unisane Business pricing</h1>
        <p>
          Each plan covers one business and includes a separate accountant
          login.
        </p>
        <fieldset className={s.switch}>
          <legend className={s.srOnly}>Billing period</legend>
          {periods.map((term) => (
            <label key={term}>
              <input
                type="radio"
                name="billing-period"
                value={term}
                checked={period === term}
                onChange={() => setPeriod(term)}
              />
              {term === 'monthly' ? (
                'Monthly'
              ) : (
                <>
                  Yearly <span>Save 2 months</span>
                </>
              )}
            </label>
          ))}
        </fieldset>
        <div className={s.cards}>
          <PlanCard plan={standard} period={period} />
          <PlanCard plan={plus} period={period} />
        </div>
        <div className={hero.heroActions}>
          <SectionLink
            className="button"
            href={businessPath('billing')}
            targetId="how-it-works"
          >
            Explore demo <ArrowRight size={17} aria-hidden="true" />
          </SectionLink>
          <SectionButton className="arrow" targetId="compare">
            Compare plans <ArrowDown size={16} aria-hidden="true" />
          </SectionButton>
        </div>
        <div className={s.notice}>
          New subscriptions are paused.{' '}
          <SectionButton className={s.demo} targetId="contact">
            Ask about plans
          </SectionButton>
        </div>
      </section>
      <Comparison period={period}>{children}</Comparison>
    </>
  )
}
