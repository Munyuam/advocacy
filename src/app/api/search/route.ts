import { type NextRequest, NextResponse } from "next/server"
import { createServiceClient } from "@/lib/supabase/server"

export async function GET(req: NextRequest) {
  try {
    const q = req.nextUrl.searchParams.get("q")?.trim() || ""

    const supabase = createServiceClient()

    /*
     * Escape characters that can interfere with
     * PostgREST filter syntax.
     */
    const searchTerm = q
      .replace(/\\/g, "\\\\")
      .replace(/%/g, "\\%")
      .replace(/,/g, "\\,")
      .replace(/\(/g, "\\(")
      .replace(/\)/g, "\\)")

    /*
     * No search query:
     * Return recent contents and campaigns.
     */
    if (!searchTerm) {
      const [
        contentsResponse,
        campaignsResponse,
      ] = await Promise.all([
        /*
         * Recent contents
         */
        supabase
          .from("contents")
          .select(
            "id, kind, title, slug, category, body, pdf_url, is_premium, published_at, source_citation, created_at, image_url"
          )
          .order("published_at", {
            ascending: false,
            nullsFirst: false,
          })
          .limit(20),

        /*
         * Recent campaigns
         *
         * raised_amount has been removed because
         * it does not exist in the campaigns table.
         */
        supabase
          .from("campaigns")
          .select(
            "id, title, slug, category, summary, body, cover_image, goal_amount, status, created_at"
          )
          .order("created_at", {
            ascending: false,
          })
          .limit(20),
      ])

      /*
       * Check contents query
       */
      if (contentsResponse.error) {
        console.error(
          "Contents error:",
          contentsResponse.error
        )

        return NextResponse.json(
          {
            error: "Failed to load resources",
            details: contentsResponse.error.message,
          },
          {
            status: 500,
          }
        )
      }

      /*
       * Check campaigns query
       */
      if (campaignsResponse.error) {
        console.error(
          "Campaigns error:",
          campaignsResponse.error
        )

        return NextResponse.json(
          {
            error: "Failed to load campaigns",
            details: campaignsResponse.error.message,
          },
          {
            status: 500,
          }
        )
      }

      /*
       * Mark contents as content results.
       */
      const contentResults =
        campaignsResponse.data
          ? contentsResponse.data?.map((content) => ({
              ...content,
              type: "content",
            }))
          : []

      /*
       * Mark campaigns as campaign results.
       */
      const campaignResults =
        campaignsResponse.data?.map((campaign) => ({
          ...campaign,
          type: "campaign",
        })) || []

      return NextResponse.json({
        results: [
          ...(contentResults || []),
          ...campaignResults,
        ],
      })
    }

    /*
     * Search contents.
     */
    const contentsResponse = await supabase
      .from("contents")
      .select(
        "id, kind, title, slug, category, body, pdf_url, is_premium, published_at, source_citation, created_at, image_url"
      )
      .or(
        `title.ilike.%${searchTerm}%,category.ilike.%${searchTerm}%,body.ilike.%${searchTerm}%`
      )
      .limit(50)

    /*
     * Search campaigns.
     *
     * raised_amount has been removed because
     * it does not exist in the campaigns table.
     */
    const campaignsResponse = await supabase
      .from("campaigns")
      .select(
        "id, title, slug, category, summary, body, cover_image, goal_amount, status, created_at"
      )
      .or(
        `title.ilike.%${searchTerm}%,category.ilike.%${searchTerm}%,summary.ilike.%${searchTerm}%,body.ilike.%${searchTerm}%`
      )
      .limit(50)

    /*
     * Check contents search.
     */
    if (contentsResponse.error) {
      console.error(
        "Contents search error:",
        contentsResponse.error
      )

      return NextResponse.json(
        {
          error: "Contents search failed",
          details: contentsResponse.error.message,
        },
        {
          status: 500,
        }
      )
    }

    /*
     * Check campaigns search.
     */
    if (campaignsResponse.error) {
      console.error(
        "Campaigns search error:",
        campaignsResponse.error
      )

      return NextResponse.json(
        {
          error: "Campaign search failed",
          details: campaignsResponse.error.message,
        },
        {
          status: 500,
        }
      )
    }

    /*
     * Mark contents as content results.
     */
    const contentResults =
      contentsResponse.data?.map((content) => ({
        ...content,
        type: "content",
      })) || []

    /*
     * Mark campaigns as campaign results.
     */
    const campaignResults =
      campaignsResponse.data?.map((campaign) => ({
        ...campaign,
        type: "campaign",
      })) || []

    /*
     * Combine both result sets.
     */
    const results = [
      ...contentResults,
      ...campaignResults,
    ]

    return NextResponse.json({
      results,
      count: results.length,
    })
  } catch (error) {
    console.error("Search API error:", error)

    return NextResponse.json(
      {
        error: "Server error",
        details:
          error instanceof Error
            ? error.message
            : "Unknown error",
      },
      {
        status: 500,
      }
    )
  }
}