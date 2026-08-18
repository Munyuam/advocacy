"use client"
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [status, setStatus] = useState<'idle'|'sending'|'success'|'error'>('idle')
  const [errorCode, setErrorCode] = useState<string | null>(null)
  const [errorMessage, setErrorMessage] = useState<string>('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('sending')
    setErrorCode(null)
    setErrorMessage('')
    try {
      const res = await fetch('/api/auth/signin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      })

      const data = await res.json()

      if (!res.ok) {
        setErrorCode(data.code || 'unknown')
        setErrorMessage(data.error || 'Sign in failed')
        setStatus('error')
        return
      }

      setStatus('success')
      router.push('/account/dashboard')
    } catch (err: any) {
      setStatus('error')
      setErrorMessage(err.message || 'Sign in failed')
    }
  }

  return (
    <main className="container mx-auto px-4 py-12">
      <div className="max-w-md">
        <h1 className="font-serif text-2xl text-[var(--color-navy)] mb-6">Sign in</h1>
        
        <form onSubmit={handleSubmit} className="space-y-4 mb-6">
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input required type="email" value={email} onChange={(e)=>setEmail(e.target.value)} className="w-full border p-2 rounded-none" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input required type="password" value={password} onChange={(e)=>setPassword(e.target.value)} className="w-full border p-2 rounded-none" />
          </div>
          <button type="submit" className="w-full bg-[var(--color-amber)] text-[var(--color-navy)] px-4 py-2 font-bold rounded-none" disabled={status === 'sending'}>
            {status === 'sending' ? 'Signing in…' : 'Sign in'}
          </button>
          {status === 'error' && errorCode === 'email_not_confirmed' && (
            <div className="p-3 bg-blue-50 border border-blue-200 rounded-none">
              <p className="text-sm text-blue-800 font-medium mb-2">Email confirmation required</p>
              <p className="text-sm text-blue-700">Please check your email and click the confirmation link to activate your account. If you didn't receive an email, check your spam folder.</p>
            </div>
          )}
          {status === 'error' && errorCode !== 'email_not_confirmed' && <p className="text-sm text-red-600">{errorMessage}</p>}
        </form>




        <p className="text-center text-sm">
          Don't have an account? <Link href="/account/register" className="text-[var(--color-amber)] font-bold hover:underline">Sign up</Link>
        </p>
      </div>
    </main>
  )
}
