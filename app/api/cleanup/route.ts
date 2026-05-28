import { NextResponse } from "next/server";
import { clearMemoryVectorStore } from "@/lib/rag";

export const runtime = "nodejs";

/**
 * DELETE /api/cleanup?sessionId=xxx
 *
 * Removes the vector store from memory for a completed session.
 */
export async function DELETE(request: Request) {
  const { searchParams } = new URL(request.url);
  const sessionId = searchParams.get("sessionId");

  if (!sessionId || sessionId.trim().length < 3) {
    return NextResponse.json({ error: "sessionId is required." }, { status: 400 });
  }

  // Sanitise: only allow alphanumeric, hyphens, underscores, dots
  if (!/^[\w.-]+$/.test(sessionId)) {
    return NextResponse.json({ error: "Invalid sessionId format." }, { status: 400 });
  }

  try {
    clearMemoryVectorStore(sessionId);
    return NextResponse.json({ deleted: true, sessionId });
  } catch {
    return NextResponse.json({ error: "Failed to delete session." }, { status: 500 });
  }
}
