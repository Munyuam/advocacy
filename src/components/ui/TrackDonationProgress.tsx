"use client"

import { useEffect, useState } from "react"

interface Donation {
  id: string
  campaign_id: string
  amount: number | null
}

interface DonationsApiResponse {
  success: boolean
  donations: Donation[]
  error?: string
}

interface TrackDonationProgressProps {
  campaignId: string
  campaignTitle: string
  goalAmount: number | null
}

export default function TrackDonationProgress({
  campaignId,
  campaignTitle,
  goalAmount,
}: TrackDonationProgressProps) {
  const [totalRaised, setTotalRaised] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  async function loadDonationProgress() {
    if (!campaignId) {
      setTotalRaised(0)
      setLoading(false)
      return
    }

    try {
      setLoading(true)
      setError("")

      const res = await fetch(
        `/api/donations?campaign_id=${encodeURIComponent(campaignId)}`,
        {
          cache: "no-store",
        }
      )

      if (!res.ok) {
        throw new Error("Failed to fetch donations")
      }

      const data: DonationsApiResponse = await res.json()

      if (!data.success) {
        throw new Error(
          data.error || "Failed to fetch donations"
        )
      }

      const total = (data.donations || []).reduce(
        (sum, donation) => {
          return sum + Number(donation.amount || 0)
        },
        0
      )

      setTotalRaised(total)
    } catch (error) {
      console.error(
        "Donation progress error:",
        error
      )

      setError(
        "Unable to load donation progress."
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadDonationProgress()
  }, [campaignId])

  if (loading) {
    return (
      <div className="border border-[var(--color-navy)]/20 bg-white p-5">
        <p className="text-sm text-[var(--color-ink)]">
          Loading donation progress...
        </p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="border border-red-200 bg-red-50 p-5">
        <p className="text-sm text-red-600">
          {error}
        </p>
      </div>
    )
  }

  /*
   * IMPORTANT:
   *
   * The goal comes directly from:
   *
   * selectedCampaign.goal_amount
   *
   * The raised amount comes from:
   *
   * SUM(donations.amount)
   */
  const goal = Number(goalAmount ?? 0)
  const raised = Number(totalRaised)

  /*
   * Calculate progress.
   *
   * Example:
   *
   * Raised = 500,000
   * Goal = 1,000,000
   *
   * 500,000 / 1,000,000 * 100
   * = 50%
   */
  const percentage =
    goal > 0
      ? Math.min((raised / goal) * 100, 100)
      : 0

  const remaining = Math.max(
    goal - raised,
    0
  )

  return (
    <div className="border border-[var(--color-navy)] bg-white p-6">

      {/* HEADER */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.15em] text-[var(--color-amber)]">
            Donation progress
          </p>

          <h3 className="font-serif text-xl text-[var(--color-navy)] mt-2">
            {campaignTitle}
          </h3>
        </div>

        <span className="text-lg font-bold text-[var(--color-navy)]">
          {Math.round(percentage)}%
        </span>
      </div>

      {/* PROGRESS BAR */}
      <div className="mt-5">
        <div className="h-3 w-full bg-[var(--color-navy)]/10 overflow-hidden">
          <div
            className="h-full bg-[var(--color-amber)] transition-all duration-500"
            style={{
              width: `${percentage}%`,
            }}
          />
        </div>
      </div>

      {/* AMOUNTS */}
      <div className="mt-4 grid grid-cols-2 gap-4">

        <div>
          <p className="text-xs uppercase tracking-wider text-[var(--color-ink)]/60">
            Raised
          </p>

          <p className="mt-1 font-serif text-xl text-[var(--color-navy)]">
            MK {raised.toLocaleString()}
          </p>
        </div>

        <div>
          <p className="text-xs uppercase tracking-wider text-[var(--color-ink)]/60">
            Goal
          </p>

          <p className="mt-1 font-serif text-xl text-[var(--color-navy)]">
            MK {goal.toLocaleString()}
          </p>
        </div>

      </div>

      {/* REMAINING */}
      <div className="mt-4 border-t border-[var(--color-navy)]/10 pt-4">

        {goal <= 0 ? (
          <p className="text-sm text-red-600">
            This campaign does not have a valid
            donation goal.
          </p>
        ) : remaining > 0 ? (
          <p className="text-sm text-[var(--color-ink)]">
            <span className="font-bold text-[var(--color-navy)]">
              MK {remaining.toLocaleString()}
            </span>{" "}
            still needed to reach the campaign goal.
          </p>
        ) : (
          <p className="text-sm font-bold text-green-700">
            🎉 This campaign has reached its goal!
          </p>
        )}

      </div>
    </div>
  )
}