"use client"
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

interface User {
  id: string
  email: string
  full_name: string
  is_premium_member: boolean
  created_at: string
}

export default function DashboardPage() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [loggingOut, setLoggingOut] = useState(false)

  useEffect(() => {
    async function loadUser() {
      try {
        const res = await fetch('/api/auth/me')
        if (res.ok) {
          const data = await res.json()
          setUser(data.user)
        } else {
          // Not authenticated, redirect to login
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

  async function handleLogout() {
    setLoggingOut(true)
    try {
      const res = await fetch('/api/auth/logout', { method: 'POST' })
      if (res.ok) {
        router.push('/account/login')
      }
    } catch (err) {
      console.error('Logout failed:', err)
    } finally {
      setLoggingOut(false)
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
        <p className="text-[var(--color-ink)]">You are not signed in. <Link href="/account/login" className="text-[var(--color-amber)]">Sign in</Link> or <Link href="/account/register" className="text-[var(--color-amber)]">create an account</Link>.</p>
      </main>
    )
  }

  return (
    <main className="container mx-auto px-4 py-12">
      <div className="max-w-2xl">
        <h1 className="font-serif text-3xl text-[var(--color-navy)] mb-8">Dashboard</h1>
        
        <div className="bg-white border border-gray-200 p-6 rounded-none mb-6">
          <h2 className="text-lg font-bold text-[var(--color-navy)] mb-4">Account Information</h2>
          <div className="space-y-3">
            <div>
              <p className="text-sm text-gray-600">Full Name</p>
              <p className="text-base text-[var(--color-navy)]">{user.full_name || 'Not set'}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Email</p>
              <p className="text-base text-[var(--color-navy)]">{user.email}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Premium Member</p>
              <p className="text-base text-[var(--color-navy)]">{user.is_premium_member ? 'Yes' : 'No'}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Member Since</p>
              <p className="text-base text-[var(--color-navy)]">{new Date(user.created_at).toLocaleDateString()}</p>
            </div>
          </div>
        </div>

        <div className="space-y-3 mb-6">
          <Link href="/account/premium" className="block w-full bg-[var(--color-amber)] text-[var(--color-navy)] px-4 py-3 font-bold rounded-none text-center hover:bg-opacity-90">
            Manage Premium
          </Link>
          <button 
            onClick={handleLogout}
            disabled={loggingOut}
            className="w-full bg-gray-800 text-white px-4 py-3 font-bold rounded-none hover:bg-gray-900 disabled:opacity-50"
          >
            {loggingOut ? 'Logging out...' : 'Log out'}
          </button>
        </div>
      </div>
    </main>
  )
}
