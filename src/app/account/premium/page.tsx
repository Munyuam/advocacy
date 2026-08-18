"use client"
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

interface User {
  id: string
  email: string
  full_name: string
  is_premium_member: boolean
}

export default function PremiumPage() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [status, setStatus] = useState<'idle'|'sending'|'success'|'error'>('idle')

  useEffect(() => {
    async function loadUser() {
      try {
        const res = await fetch('/api/auth/me')
        if (res.ok) {
          const data = await res.json()
          setUser(data.user)
        } else {
          router.push('/account/login')
        }
      } catch (err) {
        console.error('Failed to load user:', err)
        router.push('/account/login')
      } finally {
        setLoading(false)
      }
    }
    loadUser()
  }, [router])

  async function handleUpgrade() {
    if (!user) return
    setStatus('sending')
    try {
      const res = await fetch('/api/upgrade', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user_id: user.id })
      })
      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || 'Upgrade failed')
      }
      setStatus('success')
      // Update local user state
      setUser({ ...user, is_premium_member: true })
      // Redirect to dashboard after 2 seconds
      setTimeout(() => router.push('/account/dashboard'), 2000)
    } catch (err: any) {
      console.error('Upgrade error:', err)
      setStatus('error')
    }
  }

  if (loading) {
    return (
      <main className="container mx-auto px-4 py-12">
        <p className="text-[var(--color-ink)]">Loading...</p>
      </main>
    )
  }

  if (!user) {
    return (
      <main className="container mx-auto px-4 py-12">
        <p className="text-[var(--color-ink)]">You must be signed in to manage premium membership.</p>
      </main>
    )
  }

  return (
    <main className="container mx-auto px-4 py-12">
      <div className="max-w-2xl">
        <h1 className="font-serif text-3xl text-[var(--color-navy)] mb-6">Premium Membership</h1>
        
        <div className="bg-white border border-gray-200 p-6 rounded-none mb-6">
          <div className="mb-6">
            <p className="text-base text-[var(--color-ink)] mb-4">Premium members gain access to:</p>
            <ul className="space-y-2 text-[var(--color-ink)]">
              <li>✓ Full research reports</li>
              <li>✓ Downloadable teaching packs</li>
              <li>✓ Member-only webinars</li>
              <li>✓ Priority support</li>
            </ul>
          </div>

          <div className="border-t pt-6">
            <p className="text-sm text-gray-600 mb-2">Current Status</p>
            <p className="text-lg font-bold text-[var(--color-navy)] mb-6">
              {user.is_premium_member ? '✓ Premium Member' : 'Free Member'}
            </p>

            {!user.is_premium_member ? (
              <button
                onClick={handleUpgrade}
                disabled={status === 'sending'}
                className="w-full bg-[var(--color-amber)] text-[var(--color-navy)] px-4 py-3 font-bold rounded-none disabled:opacity-50 hover:bg-opacity-90"
              >
                {status === 'sending' ? 'Processing…' : 'Upgrade to Premium'}
              </button>
            ) : (
              <p className="text-sm text-green-600 font-medium">You are already a premium member!</p>
            )}

            {status === 'success' && <p className="text-sm text-green-600 mt-3">✓ Upgrade successful! Redirecting to dashboard...</p>}
            {status === 'error' && <p className="text-sm text-red-600 mt-3">✗ Upgrade failed. Please try again.</p>}
          </div>
        </div>
      </div>
    </main>
  )
}
