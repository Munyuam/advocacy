import { NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase/server'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const email = body?.email?.trim()

    if (!email) {
      return NextResponse.json(
        {
          error: 'Missing email',
        },
        { status: 400 }
      )
    }

    const supabase = createServiceClient()

    const { error } = await supabase
      .from('newsletter_subscribers')
      .insert([
        {
          email,
        },
      ])

    if (error) {
      if (error.code === '23505') {
        return NextResponse.json({
          ok: true,
          message: 'You are already subscribed to our newsletter.',
        })
      }

      console.error('Newsletter subscription error:', error)

      return NextResponse.json(
        {
          error: 'Unable to subscribe at this time.',
        },
        { status: 500 }
      )
    }

    return NextResponse.json({
      ok: true,
      message: 'You have successfully subscribed to our newsletter.',
    })
  } catch (error) {
    console.error('Newsletter API error:', error)

    return NextResponse.json(
      {
        error: 'Server error',
      },
      { status: 500 }
    )
  }
}