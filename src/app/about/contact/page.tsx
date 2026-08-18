"use client"
import { useState } from 'react'

export default function ContactPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState<'idle'|'sending'|'success'|'error'>('idle')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('sending')

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message })
      })

      if (!res.ok) throw new Error('Network error')
      setStatus('success')
      setName('')
      setEmail('')
      setMessage('')
    } catch (err) {
      setStatus('error')
    }
  }

  return (
    <main className="container mx-auto px-4 py-12">
      <h1 className="font-serif text-2xl text-[var(--color-navy)] mb-4">Contact</h1>
      <p className="text-[var(--color-ink)] mb-6">For media enquiries, partnerships, or research requests, use the form below.</p>

      <form onSubmit={handleSubmit} className="max-w-2xl space-y-4" aria-live="polite">
        <div>
          <label className="block text-sm font-medium mb-1">Name</label>
          <input value={name} onChange={(e)=>setName(e.target.value)} className="w-full border p-2 rounded-none" />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input required type="email" value={email} onChange={(e)=>setEmail(e.target.value)} className="w-full border p-2 rounded-none" />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Message</label>
          <textarea required value={message} onChange={(e)=>setMessage(e.target.value)} className="w-full border p-2 rounded-none" rows={6} />
        </div>

        <div>
          <button type="submit" className="bg-[var(--color-amber)] text-[var(--color-navy)] px-4 py-2 font-bold rounded-none" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Send message'}
          </button>
        </div>

        {status === 'success' && <p className="text-sm text-green-600">Thanks — we received your message and will reply shortly.</p>}
        {status === 'error' && <p className="text-sm text-red-600">There was a problem sending your message. Please try again later.</p>}
      </form>
    </main>
  )
}
