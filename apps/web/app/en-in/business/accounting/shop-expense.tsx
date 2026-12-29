'use client'

import { useState } from 'react'
import { money } from '@/components/business/money'
import { SampleChoices } from '@/components/shared/sample-choices'
import sample from '@/components/shared/sample.module.css'
import { cost, rent, sale } from './october'
import ui from './accounting.module.css'

export function ShopExpense() {
  const [amount, setAmount] = useState(rent)
  const result = sale - cost - amount
  return (
    <>
      <SampleChoices
        label="Rent paid"
        options={[rent, 1500, 4000]}
        value={amount}
        onChange={setAmount}
        format={money}
      />
      <div className={sample.result} role="status">
        {result < 0 ? 'October loss' : 'October profit'}
        <strong className={result < 0 ? ui.loss : undefined}>
          {money(Math.abs(result))}
        </strong>
      </div>
    </>
  )
}
