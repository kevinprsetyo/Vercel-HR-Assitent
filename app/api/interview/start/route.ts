import { NextResponse } from "next/server";
import { ZodError } from "zod";

import { startInterview } from "@/lib/interview-engine";
import { candidateSchema } from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const candidate = candidateSchema.parse(body.candidate);
    const cvContext = typeof body.cvContext === "string" ? body.cvContext.trim() : undefined;

    const response = await startInterview(candidate, cvContext);
    return NextResponse.json(response);
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json(
        {
          error: "Payload kandidat tidak valid.",
          issues: error.issues,
        },
        { status: 400 },
      );
    }
    console.error("[interview/start] ERROR:", error);
    return NextResponse.json(
      { error: "AI service temporarily unavailable." },
      { status: 500 },
    );
  }
}
