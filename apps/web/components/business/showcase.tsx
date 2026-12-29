import type { ReactNode } from 'react'
import Link from 'next/link'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { IndustryIcon } from '@/components/shared/industry-icon'
import { SectionButton } from '@/components/shared/section-button'
import { audiences, businessLabels, businessPath } from '@/lib/content/products'
import styles from './showcase.module.css'

const icons = {
  retail: 'outlets',
  wholesalers: 'stock',
  distributors: 'truck',
} as const

export function ProductHero({
  id,
  demoId = 'trade-demo',
  title,
  intro,
  children,
}: {
  id: string
  demoId?: string
  title: string
  intro: string
  children: ReactNode
}) {
  return (
    <section id={id} className={'wide ' + styles.hero} aria-labelledby="title">
      <h1 id="title">{title}</h1>
      <p>{intro}</p>
      <div className={styles.heroActions}>
        <SectionButton className="button" targetId={demoId}>
          Explore demo <ArrowDown size={17} />
        </SectionButton>
        <Link className="arrow" href={businessPath('pricing')}>
          See pricing <ArrowRight size={17} />
        </Link>
      </div>
      {children}
    </section>
  )
}

export function BusinessTypes({ id, label }: { id?: string; label: string }) {
  return (
    <nav
      id={id}
      className={'wrap industries ' + styles.audiences}
      aria-label={label}
    >
      {audiences.map((type) => (
        <Link
          key={type}
          prefetch={false}
          id={
            id === 'who'
              ? type === 'retail'
                ? 'retail-shops'
                : type
              : undefined
          }
          href={businessPath(type)}
        >
          <IndustryIcon name={icons[type]} size={46} />
          {businessLabels[type]}
        </Link>
      ))}
    </nav>
  )
}
