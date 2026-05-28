import { NextResponse } from "next/server";
import { ZodError } from "zod";

import { continueInterview } from "@/lib/interview-engine";
import { interviewChatSchema } from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const payload = interviewChatSchema.parse(body);

    const response = await continueInterview(payload);
    return NextResponse.json(response);
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json(
        {
          error: "Payload chat tidak valid.",
          issues: error.issues,
        },
        { status: 400 },
      );
    }
    console.error("[interview/chat] ERROR:", error);
    return NextResponse.json(
      { error: "AI service temporarily unavailable." },
      { status: 500 },
    );
  }
}
