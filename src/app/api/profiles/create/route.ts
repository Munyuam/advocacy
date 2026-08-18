import { NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase/server'

export async function POST(req: Request) {
  try {
    const { id, full_name, role } = await req.json()
    if (!id) return NextResponse.json({ error: 'Missing user id' }, { status: 400 })

    const supabase = createServiceClient()
    const { error } = await supabase.from('profiles').upsert({ id, full_name, role })
    if (error) return NextResponse.json({ error: error.message }, { status: 500 })
    return NextResponse.json({ ok: true })
  } catch (err) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
