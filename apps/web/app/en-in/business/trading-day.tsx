'use client'

import { useState } from 'react'
import { Quantity } from '@/components/business/examples'
import { ItemPhoto } from '@/components/business/item-photo'
import { money } from '@/components/business/money'
import ui from '@/components/shared/sample.module.css'
import { boxes, handle, perBox, purchase, supplier } from './day'

export function PurchaseBill() {
  const unitCost = purchase / boxes
  const [count, setCount] = useState<number>(boxes)
  return (
    <>
      <div className={ui.product}>
        <ItemPhoto item={{ photo: 'parcel' }} />
        <div>
          <strong>{supplier}</strong>
          <small>
            {perBox} hinges · {money(unitCost)}/box
          </small>
        </div>
      </div>
      <Quantity
        label="Boxes"
        min={1}
        max={20}
        value={count}
        onChange={setCount}
      />
      <div className={ui.result} role="status">
        {count * perBox} pcs <strong>{money(unitCost * count)}</strong>
      </div>
    </>
  )
}

export function CustomerReturn() {
  const [pieces, setPieces] = useState(2)
  return (
    <>
      <div className={ui.product}>
        <ItemPhoto item={{ photo: 'lever-handle' }} />
        <div>
          <strong>{handle.name}</strong>
          <small>{money(handle.rate)} per piece</small>
        </div>
      </div>
      <Quantity
        label="Pieces"
        min={1}
        max={8}
        value={pieces}
        onChange={setPieces}
      />
      <div className={ui.result} role="status">
        Return credit <strong>{money(pieces * handle.rate)}</strong>
      </div>
    </>
  )
}
