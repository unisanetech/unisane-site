'use client'

import { useState } from 'react'
import { Quantity } from '@/components/business/examples'
import { ItemPhoto } from '@/components/business/item-photo'
import { money } from '@/components/business/money'
import { SampleChoices } from '@/components/shared/sample-choices'
import sample from '@/components/shared/sample.module.css'

const prices = { Nila: 150, Metro: 140 }
const pieces = 24

export function BuyerPrices() {
  const [buyer, setBuyer] = useState<keyof typeof prices>('Nila')
  const rate = prices[buyer]
  return (
    <>
      <div className={sample.product}>
        <ItemPhoto item={{ photo: 'rust-tee' }} />
        <div>
          <strong>Rust T-shirt · L</strong>
          <small>
            {pieces} pieces × {money(rate)}
          </small>
        </div>
      </div>
      <SampleChoices
        label="Buyer"
        options={['Nila', 'Metro']}
        value={buyer}
        onChange={setBuyer}
      />
      <div className={sample.result} role="status">
        Quote total <strong>{money(pieces * rate)}</strong>
      </div>
    </>
  )
}

const opening = 120
const perCarton = 24

export function GodownStock() {
  const [cartons, setCartons] = useState(5)
  return (
    <>
      <div className={sample.product}>
        <ItemPhoto item={{ photo: 'blue-shirts' }} />
        <div>
          <strong>Blue shirt · L</strong>
          <small>
            Start with {opening} · {perCarton} per carton
          </small>
        </div>
      </div>
      <Quantity
        label="Cartons received"
        value={cartons}
        max={10}
        onChange={setCartons}
      />
      <div className={sample.result} role="status">
        On hand <strong>{opening + cartons * perCarton} pieces</strong>
      </div>
    </>
  )
}
