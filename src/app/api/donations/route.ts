import { NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase/server'

export async function POST(req: Request) {
  try {
    const body = await req.json()

    const {
      campaign_slug,
      donor_name,
      amount,
      message,
    } = body

    // Validate campaign slug
    if (!campaign_slug) {
      return NextResponse.json(
        { error: 'Campaign is required' },
        { status: 400 }
      )
    }

    // Validate amount
    const donationAmount = Number(amount)

    if (
      !amount ||
      Number.isNaN(donationAmount) ||
      donationAmount <= 0
    ) {
      return NextResponse.json(
        { error: 'Invalid donation amount' },
        { status: 400 }
      )
    }

    const supabase = createServiceClient()

    /*
     * Find the campaign using the slug.
     */
    const { data: campaign, error: campaignError } =
      await supabase
        .from('campaigns')
        .select('id, title, slug')
        .eq('slug', campaign_slug)
        .single()

    if (campaignError) {
      console.error(
        'Campaign lookup error:',
        campaignError
      )

      if (campaignError.code === 'PGRST116') {
        return NextResponse.json(
          { error: 'Campaign not found' },
          { status: 404 }
        )
      }

      return NextResponse.json(
        {
          error: 'Failed to find campaign',
          details: campaignError.message,
        },
        { status: 500 }
      )
    }

    /*
     * Insert donation using the campaign ID.
     */
    const { data: donation, error: donationError } =
      await supabase
        .from('donations')
        .insert({
          campaign_id: campaign.id,
          donor_name:
            donor_name?.trim() ||
            'Anonymous supporter',
          amount: donationAmount,
          message: message?.trim() || null,
        })
        .select()
        .single()

    if (donationError) {
      console.error(
        'Donation insert error:',
        donationError
      )

      return NextResponse.json(
        {
          error: 'Failed to record donation',
          details: donationError.message,
        },
        { status: 500 }
      )
    }

    return NextResponse.json(
      {
        ok: true,
        message:
          'Donation recorded successfully',
        donation,
        campaign: {
          id: campaign.id,
          title: campaign.title,
          slug: campaign.slug,
        },
      },
      { status: 201 }
    )
  } catch (error) {
    console.error(
      'Donation API error:',
      error
    )

    return NextResponse.json(
      {
        error: 'Server error',
      },
      { status: 500 }
    )
  }
}


export async function GET(req: Request) {
    const supabase = createServiceClient()

  try {
    const { searchParams } = new URL(req.url)

    const campaignId =
      searchParams.get("campaign_id")

    if (!campaignId) {
      return NextResponse.json(
        {
          success: false,
          error: "campaign_id is required",
        },
        { status: 400 }
      )
    }

    const { data, error } = await supabase
      .from("donations")
      .select("id, campaign_id, amount")
      .eq("campaign_id", campaignId)

    if (error) {
      console.error(
        "Donation fetch error:",
        error
      )

      return NextResponse.json(
        {
          success: false,
          error: error.message,
        },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      donations: data || [],
    })
  } catch (error) {
    console.error(error)

    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch donations",
      },
      { status: 500 }
    )
  }
}