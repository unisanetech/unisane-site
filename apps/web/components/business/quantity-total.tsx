'use client'

import { useState } from 'react'
import { Quantity } from '@/components/business/examples'
import { money } from '@/components/business/money'
import ui from '@/components/shared/sample.module.css'

export function QuantityTotal({
  label,
  initial,
  max,
  rate,
  result,
}: {
  label: string
  initial: number
  max: number
  rate: number
  result: string
}) {
  const [count, setCount] = useState(initial)
  return (
    <>
      <Quantity
        label={label}
        min={1}
        max={max}
        value={count}
        onChange={setCount}
      />
      <div className={ui.result} role="status">
        {result} <strong>{money(count * rate)}</strong>
      </div>
    </>
  )
}

export function RemainingStock({
  label,
  initial,
  opening,
  result,
  unit,
}: {
  label: string
  initial: number
  opening: number
  result: string
  unit: 'pack' | 'carton'
}) {
  const [count, setCount] = useState(initial)
  const left = opening - count
  return (
    <>
      <Quantity label={label} value={count} max={opening} onChange={setCount} />
      <div className={ui.result} role="status">
        {result}{' '}
        <strong>
          {left} {unit}
          {left === 1 ? '' : 's'}
        </strong>
      </div>
    </>
  )
}
