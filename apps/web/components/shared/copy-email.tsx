'use client'

import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { email } from '@/lib/content/products'

export function CopyEmail() {
  const [message, setMessage] = useState('')
  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setMessage('Copied')
    } catch {
      setMessage('Select the address to copy it.')
    }
  }
  return (
    <div className="email">
      <span>{email}</span>
      <button
        type="button"
        onClick={copy}
        aria-label="Copy email address"
        title="Copy email address"
      >
        {message === 'Copied' ? <Check size={18} /> : <Copy size={18} />}
      </button>
      <span role="status">{message}</span>
    </div>
  )
}
