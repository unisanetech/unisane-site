'use client'

import { useState } from 'react'
import { Quantity } from '@/components/business/examples'
import { ItemPhoto } from '@/components/business/item-photo'
import { SampleChoices } from '@/components/shared/sample-choices'
import ui from '@/components/shared/sample.module.css'
import {
  balance,
  locations,
  notebooks,
  paper,
  pens,
  pieces,
  type Location,
} from './stock'
import stock from './inventory.module.css'

export function StockByLocation() {
  const [place, setPlace] = useState<Location>('Godown')
  const { onHand, reserved, available } = balance(pens, place)
  return (
    <>
      <div className={ui.product}>
        <ItemPhoto item={pens} />
        <div>
          <strong>{pens.name}</strong>
          <small>
            {onHand} on hand · {reserved} reserved
          </small>
        </div>
      </div>
      <SampleChoices
        label="Location"
        options={locations}
        value={place}
        onChange={setPlace}
      />
      <div className={ui.result} role="status">
        Available <strong>{pieces(available)}</strong>
      </div>
    </>
  )
}

const filters = ['Low stock', 'Zero on hand'] as const

export function StockAlerts() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('Low stock')
  const item = filter === 'Low stock' ? notebooks : paper
  return (
    <>
      <div className={ui.product}>
        <ItemPhoto item={item} />
        <div aria-live="polite" aria-atomic="true">
          <strong>{item.name}</strong>
          <small>Shop · Minimum {pieces(item.minimum)}</small>
        </div>
      </div>
      <SampleChoices
        label="Show"
        options={filters}
        value={filter}
        onChange={setFilter}
      />
      <div className={ui.result + ' ' + stock.alert} role="status">
        On hand <strong>{pieces(item.shop)}</strong>
      </div>
    </>
  )
}

const sent = 8
export function StockTransfer() {
  const [received, setReceived] = useState(5)
  return (
    <>
      <div className={ui.product}>
        <ItemPhoto item={{ photo: 'tape' }} />
        <div>
          <strong>Packing tape</strong>
          <small>{sent} sent from godown to shop</small>
        </div>
      </div>
      <Quantity
        label="Received"
        max={sent}
        value={received}
        onChange={setReceived}
      />
      <div className={ui.result} role="status">
        In transit <strong>{pieces(sent - received)}</strong>
      </div>
    </>
  )
}
