"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import TrackDonationProgress from "../../components/ui/TrackDonationProgress"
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
  campaigns: Campaign[]
}

export default function DonatePage() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([])
  const [selectedSlug, setSelectedSlug] = useState("")
  const [loadingCampaigns, setLoadingCampaigns] = useState(true)
  const [campaignError, setCampaignError] = useState("")

  const [name, setName] = useState("")
  const [amount, setAmount] = useState("25")
  const [message, setMessage] = useState("")
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle")

  useEffect(() => {
    async function getCampaigns() {
      try {
        setLoadingCampaigns(true)
        setCampaignError("")

        const res = await fetch("/api/campaigns", {
          cache: "no-store",
        })

        if (!res.ok) {
          throw new Error("Failed to fetch campaigns")
        }

        const data: CampaignApiResponse = await res.json()

        if (!data.success) {
          throw new Error("Failed to fetch campaigns")
        }

        setCampaigns(data.campaigns || [])

        if (data.campaigns?.length > 0) {
          setSelectedSlug(data.campaigns[0].slug)
        }
      } catch (error) {
        console.error("Campaign fetch error:", error)

        setCampaignError(
          "Unable to load campaigns. Please try again."
        )
      } finally {
        setLoadingCampaigns(false)
      }
    }

    getCampaigns()
  }, [])

  const selectedCampaign =
    campaigns.find(
      (campaign) => campaign.slug === selectedSlug
    ) ?? campaigns[0]

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()

    if (!selectedCampaign) {
      setStatus("error")
      return
    }

    const donationAmount = Number(amount)

    if (!donationAmount || donationAmount <= 0) {
      setStatus("error")
      return
    }

    setStatus("sending")

    try {
      const res = await fetch("/api/donations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          campaign_slug: selectedCampaign.slug,
          donor_name: name || "Anonymous supporter",
          amount: donationAmount,
          message,
        }),
      })

      if (!res.ok) {
        throw new Error("Donation failed")
      }

      setStatus("success")
      setName("")
      setAmount("25")
      setMessage("")

      /*
       * Refresh campaign data so the donation
       * progress updates immediately.
       */
      const campaignsRes = await fetch("/api/campaigns", {
        cache: "no-store",
      })

      if (campaignsRes.ok) {
        const campaignsData: CampaignApiResponse =
          await campaignsRes.json()

        if (campaignsData.success) {
          setCampaigns(campaignsData.campaigns || [])
        }
      }
    } catch (error) {
      console.error("Donation error:", error)
      setStatus("error")
    }
  }

  return (
    <main className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.2fr_0.8fr] items-start">

        {/* LEFT SIDE */}
        <section>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-amber)]">
            Support justice
          </p>

          <h1 className="font-serif text-4xl text-[var(--color-navy)] mt-3 mb-4">
            Make a donation
          </h1>

          <p className="max-w-xl text-[var(--color-ink)] leading-relaxed">
            Your contribution fuels legal advocacy, emergency relief,
            community protection, and policy work for people facing
            exclusion and harm.
          </p>

          {/* CAMPAIGN SELECTION */}
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {loadingCampaigns ? (
              <p className="text-sm text-[var(--color-ink)]">
                Loading campaigns...
              </p>
            ) : campaignError ? (
              <p className="text-sm text-red-600">
                {campaignError}
              </p>
            ) : campaigns.length === 0 ? (
              <p className="text-sm text-[var(--color-ink)]">
                No campaigns are currently available.
              </p>
            ) : (
              campaigns.map((campaign) => (
                <button
                  key={campaign.id}
                  type="button"
                  onClick={() => {
                    setSelectedSlug(campaign.slug)
                    setStatus("idle")
                  }}
                  className={`border p-4 text-left rounded-none transition-colors ${
                    selectedSlug === campaign.slug
                      ? "border-[var(--color-navy)] bg-[var(--color-amber)]/10"
                      : "border-[var(--color-navy)]/20 bg-white"
                  }`}
                >
                  <div className="text-xs uppercase tracking-[0.15em] text-[var(--color-navy)]/70">
                    Campaign
                  </div>

                  <div className="font-serif text-lg text-[var(--color-navy)] mt-2">
                    {campaign.title}
                  </div>

                  <div className="text-sm text-[var(--color-ink)] mt-2">
                    Goal: MK{" "}
                    {Number(
                      campaign.goal_amount || 0
                    ).toLocaleString()}
                  </div>

                  {/* <div className="text-sm text-[var(--color-ink)] mt-1">
                    Raised: MK{" "}
                    {Number(
                      campaign.raised_amount || 0
                    ).toLocaleString()}
                  </div> */}
                </button>
              ))
            )}
          </div>

          {/* DONATION PROGRESS */}
          {selectedCampaign && (
            <div className="mt-8">
              <TrackDonationProgress
                campaignId={selectedCampaign.id}
                campaignTitle={selectedCampaign.title}
                goalAmount={selectedCampaign.goal_amount}
              />
            </div>
          )}
        </section>

        {/* RIGHT SIDE - DONATION FORM */}
        <aside className="border border-[var(--color-navy)] bg-white p-6 rounded-none">
          <h2 className="font-serif text-2xl text-[var(--color-navy)]">
            Your gift
          </h2>

          <form
            onSubmit={handleSubmit}
            className="mt-5 space-y-4"
          >
            {/* NAME */}
            <div>
              <label
                htmlFor="donate-name"
                className="block text-sm font-medium mb-1"
              >
                Name (optional)
              </label>

              <input
                id="donate-name"
                type="text"
                value={name}
                onChange={(e) =>
                  setName(e.target.value)
                }
                className="w-full border border-[var(--color-navy)]/30 p-2 rounded-none bg-[var(--color-paper)]"
                placeholder="Alex Carter"
              />
            </div>

            {/* AMOUNT */}
            <div>
              <label
                htmlFor="donate-amount"
                className="block text-sm font-medium mb-1"
              >
                Amount (MK)
              </label>

              <input
                id="donate-amount"
                type="number"
                min="5"
                step="5"
                value={amount}
                onChange={(e) =>
                  setAmount(e.target.value)
                }
                className="w-full border border-[var(--color-navy)]/30 p-2 rounded-none bg-[var(--color-paper)]"
                required
              />
            </div>

            {/* MESSAGE */}
            <div>
              <label
                htmlFor="donate-message"
                className="block text-sm font-medium mb-1"
              >
                Message (optional)
              </label>

              <textarea
                id="donate-message"
                rows={3}
                value={message}
                onChange={(e) =>
                  setMessage(e.target.value)
                }
                className="w-full border border-[var(--color-navy)]/30 p-2 rounded-none bg-[var(--color-paper)]"
                placeholder="In solidarity with the communities we serve."
              />
            </div>

            {/* SELECTED CAMPAIGN */}
            <div className="border-t border-[var(--color-navy)]/20 pt-4">
              <div className="flex items-center justify-between text-sm text-[var(--color-ink)] gap-4">
                <span>Campaign</span>

                <span className="font-medium text-[var(--color-navy)] text-right">
                  {selectedCampaign
                    ? selectedCampaign.title
                    : "No campaign selected"}
                </span>
              </div>
            </div>

            {/* SUBMIT */}
            <button
              type="submit"
              disabled={
                status === "sending" ||
                loadingCampaigns ||
                !selectedCampaign
              }
              className="w-full bg-[var(--color-amber)] text-[var(--color-navy)] px-5 py-3 font-bold rounded-none disabled:opacity-70"
            >
              {status === "sending"
                ? "Processing…"
                : "Give securely"}
            </button>

            {/* STATUS */}
            <div
              aria-live="polite"
              className="min-h-6"
            >
              {status === "success" && (
                <p className="text-sm text-green-700">
                  Thank you — your support has been
                  recorded.
                </p>
              )}

              {status === "error" && (
                <p className="text-sm text-red-600">
                  There was a problem with your
                  donation. Please try again.
                </p>
              )}
            </div>
          </form>
        </aside>
      </div>

      {/* CAMPAIGNS LINK */}
      <div className="mt-12 border-t border-[var(--color-navy)]/20 pt-8">
        <Link
          href="/campaigns"
          className="text-sm font-bold text-[var(--color-amber)] underline underline-offset-4"
        >
          Explore all campaigns
        </Link>
      </div>
    </main>
  )
}

