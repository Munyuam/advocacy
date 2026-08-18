import { NextResponse } from "next/server";
import { createServiceClient } from '@/lib/supabase/server'

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;

    console.log("[API /api/resources/[slug]] slug received:", slug);

    const supabase = createServiceClient()

    const { data, error } = await supabase
      .from("contents")
      .select(
        `
        id,
        kind,
        title,
        slug,
        category,
        body,
        pdf_url,
        is_premium,
        published_at,
        source_citation,
        created_at,
        image_url
        `
      )
      .eq("slug", slug)
      .single();

    if (error) {
      console.error("Supabase error:", error);

      return NextResponse.json(
        {
          error: "Failed to fetch resource",
          details: error.message,
        },
        { status: 500 }
      );
    }

    if (!data) {
      return NextResponse.json(
        {
          error: "Resource not found",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      resource: data,
    });
  } catch (error) {
    console.error("API error:", error);

    return NextResponse.json(
      {
        error: "Internal server error",
      },
      { status: 500 }
    );
  }
}