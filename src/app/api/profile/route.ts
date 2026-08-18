import { NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase/server'

export async function POST(req: Request) {
  try {
    const authHeader = req.headers.get('authorization')
    let token = authHeader && authHeader.startsWith('Bearer ') ? authHeader.split(' ')[1] : null
    if (!token) {
      const body = await req.json().catch(()=>({}))
      token = body?.token
    }
    if (!token) return NextResponse.json({ error: 'Missing token' }, { status: 401 })

    const supabase = createServiceClient()
    const { data, error: getUserError } = await supabase.auth.getUser(token)
    if (getUserError || !data?.user) return NextResponse.json({ error: 'Invalid token' }, { status: 401 })

    const user = data.user
    const { data: profile, error } = await supabase.from('profiles').select('*').eq('id', user.id).single()
    if (error) return NextResponse.json({ error: error.message }, { status: 500 })
    return NextResponse.json({ profile })
  } catch (err) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
