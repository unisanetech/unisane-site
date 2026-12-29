'use client'

import { useState } from 'react'
import {
  buyer,
  hinge,
  invoice,
  issued,
  receipt,
  total,
} from '@/app/en-in/business/day'
import { ItemPhoto } from '@/components/business/item-photo'
import { money } from '@/components/business/money'
import { SampleChoices } from '@/components/shared/sample-choices'
import ui from '@/components/shared/sample.module.css'

export function Invoice() {
  return (
    <>
      <div className={ui.product}>
        <ItemPhoto item={{ photo: 'hinge-stack' }} />
        <div>
          <strong>{buyer}</strong>
          <small>
            {invoice} · {issued} {hinge.name.toLowerCase()}
          </small>
        </div>
        <b>{money(total)}</b>
      </div>
      <SamplePayment total={total} receipt={receipt} />
    </>
  )
}

export function SamplePayment({
  total,
  receipt,
  initial = receipt,
  label = 'Amount received',
}: {
  total: number
  receipt: number
  initial?: number
  label?: string
}) {
  const [paid, setPaid] = useState(initial)
  const due = total - paid
  return (
    <>
      <SampleChoices
        label={label}
        options={[0, receipt, total]}
        value={paid}
        onChange={setPaid}
        format={money}
      />
      <div className={ui.result} role="status">
        Balance due <strong>{due ? money(due) : 'Paid in full'}</strong>
      </div>
    </>
  )
}
