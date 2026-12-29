'use client'

import { type ReactNode, useRef, useState } from 'react'
import { Plus, Minus, X, ZoomIn, ZoomOut } from 'lucide-react'
import sample from '@/components/shared/sample.module.css'
import styles from './showcase.module.css'

type Screen = {
  trigger?: ReactNode
  triggerLabel?: string
  title: string
  caption: ReactNode
  src: string
  width: number
  height: number
  alt: string
}

export function Preview({
  title,
  caption,
  src,
  width,
  height,
  alt,
  trigger,
  triggerLabel,
}: Screen) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [zoom, setZoom] = useState(false)
  return (
    <>
      <button
        type="button"
        className={triggerLabel ? 'arrow' : styles.plus}
        aria-label={
          triggerLabel
            ? triggerLabel + ' for ' + title
            : 'View example: ' + title
        }
        aria-haspopup="dialog"
        title={title}
        onClick={() => dialog.current?.showModal()}
      >
        {trigger ?? <Plus size={19} />}
        {triggerLabel}
      </button>
      <dialog
        ref={dialog}
        className={styles.dialog}
        data-phone={height > 2 * width || undefined}
        aria-label={title}
        onClose={() => setZoom(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close()
        }}
      >
        <div>
          <button
            type="button"
            aria-label="Close preview"
            onClick={() => dialog.current?.close()}
          >
            <X size={22} />
          </button>
          <button
            type="button"
            aria-label={zoom ? 'Fit screenshot' : 'Enlarge screenshot'}
            onClick={() => setZoom(!zoom)}
          >
            {zoom ? <ZoomOut size={19} /> : <ZoomIn size={19} />}
          </button>
          <strong>{title}</strong>
          <p>{caption}</p>
          <div className={zoom ? styles.zoom : undefined}>
            {/* eslint-disable-next-line @next/next/no-img-element -- Zoom uses the original, pre-sized screenshot. */}
            <img
              src={src}
              width={width}
              height={height}
              alt={alt}
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </dialog>
    </>
  )
}

export function Quantity({
  value,
  min = 0,
  max,
  label,
  onChange,
}: {
  value: number
  min?: number
  max: number
  label: string
  onChange: (n: number) => void
}) {
  return (
    <div className={sample.quantity}>
      <span>{label}</span>
      <button
        type="button"
        aria-label={'Decrease ' + label}
        disabled={value <= min}
        onClick={() => onChange(value - 1)}
      >
        <Minus size={16} />
      </button>
      <b>{value}</b>
      <button
        type="button"
        aria-label={'Increase ' + label}
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
      >
        <Plus size={16} />
      </button>
    </div>
  )
}
