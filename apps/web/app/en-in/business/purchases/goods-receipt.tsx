'use client'

import { useState } from 'react'
import { Quantity } from '@/components/business/examples'
import { ItemPhoto } from '@/components/business/item-photo'
import sample from '@/components/shared/sample.module.css'

const ordered = 10

export function GoodsReceipt() {
  const [received, setReceived] = useState(6)
  const remaining = ordered - received
  return (
    <>
      <div className={sample.product}>
        <ItemPhoto item={{ photo: 'pen-pack' }} />
        <div>
          <strong>Blue ballpoint pens</strong>
          <small>{ordered} boxes ordered · Main godown</small>
        </div>
      </div>
      <Quantity
        label="Boxes received"
        value={received}
        max={ordered}
        onChange={setReceived}
      />
      <div className={sample.result} role="status">
        Still to arrive{' '}
        <strong>
          {remaining} {remaining === 1 ? 'box' : 'boxes'}
        </strong>
      </div>
    </>
  )
}
