"use client"
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function RegisterPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const [status, setStatus] = useState<'idle'|'sending'|'success'|'error'>('idle')
  const [error, setError] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    
    if (password !== confirmPassword) {
      setError('Passwords do not match')
      return
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }

    setStatus('sending')
    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, fullName })
      })

      const data = await res.json()

      console.log("data from db: ", data)

      if (!res.ok) {
        setError(data.error || 'Failed to create account')
        setStatus('error')
        return
      }

      setStatus('success')
      setError('')
      // Redirect to dashboard
      router.push('/account/dashboard')
    } catch (err: any) {
      setStatus('error')
      setError(err.message || 'Failed to create account')
    }
  }

  return (
    <main className="container mx-auto px-4 py-12">
      <div className="max-w-md">
        <h1 className="font-serif text-2xl text-[var(--color-navy)] mb-6">Create account</h1>
        
        <form onSubmit={handleSubmit} className="space-y-4 mb-6">
          <div>
            <label className="block text-sm font-medium mb-1">Full Name</label>
            <input 
              type="text" 
              value={fullName} 
              onChange={(e)=>setFullName(e.target.value)} 
              className="w-full border p-2 rounded-none" 
              placeholder="John Doe"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input 
              required 
              type="email" 
              value={email} 
              onChange={(e)=>setEmail(e.target.value)} 
              className="w-full border p-2 rounded-none" 
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input 
              required 
              type="password" 
              value={password} 
              onChange={(e)=>setPassword(e.target.value)} 
              className="w-full border p-2 rounded-none" 
              placeholder="At least 6 characters"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Confirm Password</label>
            <input 
              required 
              type="password" 
              value={confirmPassword} 
              onChange={(e)=>setConfirmPassword(e.target.value)} 
              className="w-full border p-2 rounded-none" 
              placeholder="Re-enter password"
            />
          </div>

          <button 
            type="submit" 
            className="w-full bg-[var(--color-amber)] text-[var(--color-navy)] px-4 py-2 font-bold rounded-none disabled:opacity-50" 
            disabled={status === 'sending'}
          >
            {status === 'sending' ? 'Creating account…' : 'Sign up'}
          </button>

          {error && <p className="text-sm text-red-600">{error}</p>}
          {status === 'error' && !error && <p className="text-sm text-red-600">Failed to create account. Please try again.</p>}
        </form>

        <p className="text-center text-sm mt-6">
          Already have an account? <Link href="/account/login" className="text-[var(--color-amber)] font-bold hover:underline">Sign in</Link>
        </p>
      </div>
    </main>
  )
}
