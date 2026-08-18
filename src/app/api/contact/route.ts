import { NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase/server'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { name, email, message } = body

    if (!email || !message) return NextResponse.json({ error: 'Missing fields' }, { status: 400 })

    const supabase = createServiceClient()
    const { error } = await supabase.from('contact_submissions').insert([{ name, email, message }])

    if (error) return NextResponse.json({ error: error.message }, { status: 500 })
    return NextResponse.json({ ok: true })
  } catch (err) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
