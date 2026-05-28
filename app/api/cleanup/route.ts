import { NextResponse } from "next/server";
import { unlink } from "node:fs/promises";
import path from "node:path";

export const runtime = "nodejs";

/**
 * DELETE /api/cleanup?sessionId=xxx
 *
 * Removes the chroma_db vector store file for a completed session.
 * Called client-side after the result is saved, so disk space is reclaimed.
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

  const filePath = path.join(process.cwd(), "chroma_db", `${sessionId}.json`);

  try {
    await unlink(filePath);
    return NextResponse.json({ deleted: true, sessionId });
  } catch (err) {
    // File may not exist — that's fine
    const code = (err as NodeJS.ErrnoException).code;
    if (code === "ENOENT") {
      return NextResponse.json({ deleted: false, reason: "file not found" });
    }
    return NextResponse.json({ error: "Failed to delete session file." }, { status: 500 });
  }
}
