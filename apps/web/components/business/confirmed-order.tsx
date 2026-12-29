import { CircleCheck } from 'lucide-react'
import { ItemPhoto, type ItemPhotoName } from './item-photo'
import record from './record-preview.module.css'

export function ConfirmedOrder({
  party,
  reference,
  photo,
  item,
  detail,
  label,
  value,
}: {
  party: string
  reference: string
  photo: ItemPhotoName
  item: string
  detail: string
  label: string
  value: string
}) {
  return (
    <>
      <div className={record.party}>
        <div>
          <strong>{party}</strong>
          <small>{reference}</small>
        </div>
        <span className={record.confirmed}>
          <CircleCheck size={14} /> Confirmed
        </span>
      </div>
      <div className={record.item}>
        <ItemPhoto item={{ photo }} />
        <div>
          <strong>{item}</strong>
          <small>{detail}</small>
        </div>
        <div>
          <small>{label}</small>
          <b>{value}</b>
        </div>
      </div>
    </>
  )
}
