import EditorialImage from '@/components/ui/Image'
import { notFound } from 'next/navigation'
import DonationForm from '@/components/campaigns/DonationForm'

interface Campaign {
  id: string
  title: string
  slug: string
  category: string
  summary: string | null
  body: string | null
  cover_image: string | null
  goal_amount: number | null
  status: string | null
  created_at: string
}

interface CampaignApiResponse {
  success: boolean
  campaign: Campaign
}

async function getCampaign(slug: string): Promise<Campaign | null> {
  try {
    const baseUrl =
      process.env.NEXT_PUBLIC_SITE_URL ||
      'http://localhost:3000'

    const response = await fetch(
      `${baseUrl}/api/campaigns/${encodeURIComponent(slug)}`,
      {
        cache: 'no-store',
      }
    )

    if (!response.ok) {
      console.error(
        'Campaign API returned:',
        response.status
      )

      return null
    }

    const data: CampaignApiResponse =
      await response.json()

    if (!data.success || !data.campaign) {
      return null
    }

    return data.campaign
  } catch (error) {
    console.error(
      'Failed to fetch campaign:',
      error
    )

    return null
  }
}

export default async function CampaignDetail({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params

  const campaign = await getCampaign(slug)

  if (!campaign) {
    notFound()
  }

  const goal = Number(campaign.goal_amount || 0)
  // const raised = Number(campaign.raised_amount || 0)

  // const progress =
  //   goal > 0
  //     ? Math.min((raised / goal) * 100, 100)
  //     : 0

  return (
    <main className="container mx-auto px-4 py-12">

      <article>

        {/* Campaign header */}
        <header className="mb-8">

          <p className="text-xs uppercase tracking-widest font-bold text-[var(--color-amber)]">
            {campaign.category.replaceAll('-', ' ')}
          </p>

          <h1 className="font-serif text-3xl md:text-4xl text-[var(--color-navy)] mt-2">
            {campaign.title}
          </h1>

          {campaign.summary && (
            <p className="text-[var(--color-ink)] text-lg leading-relaxed mt-4 max-w-3xl">
              {campaign.summary}
            </p>
          )}

        </header>

        {/* Campaign image */}
        <EditorialImage
          src={
            campaign.cover_image ||
            'https://images.unsplash.com/photo-1509099836639-18ba1795216d?q=80&w=1200&auto=format&fit=crop'
          }
          alt={`${campaign.title} cover`}
          ratio={16 / 9}
        />

        {/* Content + Donation */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Campaign body */}
          <div className="lg:col-span-2">

            <section
              aria-labelledby="campaign-about"
            >
              <h2
                id="campaign-about"
                className="font-serif text-2xl text-[var(--color-navy)] mb-5"
              >
                About this campaign
              </h2>

              {campaign.body ? (
                <div className="text-[var(--color-ink)] leading-8 whitespace-pre-line">

                  {campaign.body
                    .split(/\n\s*\n/)
                    .map((paragraph, index) => (
                      <p
                        key={index}
                        className="mb-6"
                      >
                        {paragraph.trim()}
                      </p>
                    ))}

                </div>
              ) : (
                <p className="text-[var(--color-ink)]">
                  More information about this campaign
                  will be available soon.
                </p>
              )}

            </section>

          </div>

          {/* Donation sidebar */}
          <aside
            aria-labelledby="donate"
            className="border border-black/10 p-5 bg-white rounded-none h-fit sticky top-6"
          >

            <h2
              id="donate"
              className="font-serif text-2xl text-[var(--color-navy)] mb-5"
            >
              Support this campaign
            </h2>

            {/* Funding information */}
            <div className="mb-5">

              <div className="flex justify-between items-end mb-2">

                

                <div className="text-left">
                  <p className="text-xs uppercase tracking-wide text-gray-500">
                    Goal
                  </p>

                  <p className="text-sm font-bold text-[var(--color-navy)]">
                    MK{goal.toLocaleString()}
                  </p>
                </div>

              </div>

            </div>

            {/* Donation form */}
            <DonationForm slug={campaign.slug} />

          </aside>

        </div>

      </article>

    </main>
  )
}