"use client"
import { useState } from 'react'

export default function DonationForm({ slug }: { slug: string }) {
  const [name, setName] = useState('')
  const [amount, setAmount] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('sending')

    try {
      const res = await fetch('/api/donations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ campaign_slug: slug, donor_name: name, amount: Number(amount), message })
      })

      if (!res.ok) throw new Error('Network error')

      setStatus('success')
      setName('')
      setAmount('')
      setMessage('')
    } catch (err) {
      setStatus('error')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div>
        <label htmlFor="donor-name" className="block text-sm font-medium mb-1">Name (optional)</label>
        <input id="donor-name" value={name} onChange={(e)=>setName(e.target.value)} className="w-full border p-2 rounded-none" />
      </div>

      <div>
        <label htmlFor="donation-amount" className="block text-sm font-medium mb-1">Amount (MK)</label>
        <input id="donation-amount" required value={amount} onChange={(e)=>setAmount(e.target.value)} type="number" min="1" step="0.01" className="w-full border p-2 rounded-none" />
      </div>

      <div>
        <label htmlFor="donation-message" className="block text-sm font-medium mb-1">Message (optional)</label>
        <textarea id="donation-message" value={message} onChange={(e)=>setMessage(e.target.value)} className="w-full border p-2 rounded-none" rows={3} />
      </div>

      <div>
        <button type="submit" className="bg-[var(--color-amber)] text-[var(--color-navy)] px-4 py-2 font-bold rounded-none" disabled={status === 'sending'}>
          {status === 'sending' ? 'Processing…' : 'Donate'}
        </button>
        <div aria-live="polite">
          {status === 'success' && <p className="text-sm text-green-600 mt-2">Thank you for your contribution.</p>}
          {status === 'error' && <p className="text-sm text-red-600 mt-2">There was an error submitting your donation.</p>}
        </div>
      </div>
    </form>
  )
}
