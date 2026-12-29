'use client'

import { useState } from 'react'
import { money } from '@/components/business/money'
import { SampleChoices } from '@/components/shared/sample-choices'
import sample from '@/components/shared/sample.module.css'

export function CashChange({ total }: { total: number }) {
  const [cash, setCash] = useState(200)
  return (
    <>
      <SampleChoices
        label="Cash received"
        options={[total, 200, 500]}
        value={cash}
        onChange={setCash}
        format={money}
      />
      <div className={sample.result} role="status">
        Change to return <strong>{money(cash - total)}</strong>
      </div>
    </>
  )
}
