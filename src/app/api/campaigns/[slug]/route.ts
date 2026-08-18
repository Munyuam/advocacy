import { NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/server";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;

    console.log("[API /api/campaigns/[slug]] slug received:", slug);

    const supabase = createServiceClient();

    const { data, error } = await supabase
      .from("campaigns")
      .select(`
        id,
        title,
        slug,
        category,
        summary,
        body,
        cover_image,
        goal_amount,
        status,
        created_at
      `)
      .eq("slug", slug)
      .single();

    if (error) {
      console.error("Supabase error:", error);

      // Resource/campaign doesn't exist
      if (error.code === "PGRST116") {
        return NextResponse.json(
          {
            error: "Campaign not found",
          },
          { status: 404 }
        );
      }

      return NextResponse.json(
        {
          error: "Failed to fetch campaign",
          details: error.message,
        },
        { status: 500 }
      );
    }

    if (!data) {
      return NextResponse.json(
        {
          error: "Campaign not found",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      campaign: data,
    });
  } catch (error) {
    console.error("Campaign API error:", error);

    return NextResponse.json(
      {
        error: "Internal server error",
      },
      { status: 500 }
    );
  }
}