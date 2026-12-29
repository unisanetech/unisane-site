import type { ReactNode } from 'react'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { SectionButton, SectionLink } from '@/components/shared/section-button'
import { type BusinessPage, businessPath } from '@/lib/content/products'

export function Questions({
  questions,
}: {
  questions: readonly (readonly [string, ReactNode])[]
}) {
  return (
    <section className="wrap section questions" id="faqs">
      <div>
        <h2 id="faq-title">Common questions</h2>
        <SectionButton targetId="contact" className="arrow">
          Ask us a question <ArrowRight size={17} />
        </SectionButton>
      </div>
      <div>
        {questions.map(([question, answer], i) => (
          <details key={question} open={i === 0}>
            <summary>
              {question} <ChevronDown size={19} />
            </summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

export function FeatureLink({
  page,
  targetId,
  children,
}: {
  page: BusinessPage
  targetId?: string
  children: string
}) {
  return (
    <SectionLink
      className="arrow"
      href={businessPath(page)}
      targetId={targetId}
      prefetch={false}
    >
      {children} <ArrowRight size={17} />
    </SectionLink>
  )
}
