import { NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  try {
    const supabase = createServiceClient();

    const { searchParams } = new URL(request.url);

    const status = searchParams.get("status");
    const category = searchParams.get("category");
    const limit = Number(searchParams.get("limit") || 20);

    let query = supabase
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
      .order("created_at", { ascending: false })
      .limit(limit);

    // Optional filters
    if (status) {
      query = query.eq("status", status);
    }

    if (category) {
      query = query.eq("category", category);
    }

    const { data, error } = await query;

    if (error) {
      console.error("Supabase error:", error);

      return NextResponse.json(
        {
          error: "Failed to fetch campaigns",
          details: error.message,
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      campaigns: data || [],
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