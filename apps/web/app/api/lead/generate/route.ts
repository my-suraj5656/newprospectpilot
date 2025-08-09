import { NextRequest, NextResponse } from "next/server";
import { db } from "../../../../lib/db";
import { businessInputs } from "../../../../lib/schema";
import { leadQueue } from "../../../../lib/queue";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, keywords, location } = body;

    if (!name || !keywords || !location) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const [input] = await db
      .insert(businessInputs)
      .values({ name, keywords: JSON.stringify(keywords), location })
      .returning();

    await leadQueue.add("generate-leads", {
      inputId: input.id,
      keywords,
      location,
    });

    return NextResponse.json({ success: true, input });
  } catch (error) {
    console.error("Error in /api/lead/generate:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
