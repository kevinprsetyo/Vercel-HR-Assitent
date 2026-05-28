import { NextResponse } from "next/server";

import { extractTextFromPdf } from "@/lib/pdf";
import { MAX_UPLOAD_SIZE_BYTES } from "@/lib/constants";
import { ingestCvText } from "@/lib/rag";
import { uploadSchema } from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const fullName = formData.get("fullName");

    uploadSchema.parse({ fullName });

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "CV file is required." }, { status: 400 });
    }

    if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
      return NextResponse.json({ error: "Only PDF files are allowed." }, { status: 400 });
    }

    if (file.size > MAX_UPLOAD_SIZE_BYTES) {
      return NextResponse.json({ error: "PDF must be 20MB or smaller." }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const extractedText = await extractTextFromPdf(buffer);

    if (!extractedText) {
      return NextResponse.json({ error: "Unable to extract text from PDF." }, { status: 400 });
    }

    const safeName = String(fullName).replace(/[^a-zA-Z0-9]+/g, "-").toLowerCase();
    const sessionId = `${safeName}-${Date.now()}`;
    const chunksStored = await ingestCvText(sessionId, extractedText);

    return NextResponse.json({
      extractedText,
      chunksStored,
      sessionId,
      fileName: file.name,
    });
  } catch (error) {
    console.error("[upload] ERROR:", error);
    const message = error instanceof Error ? error.message : "Upload failed.";
    
    // If it's a PDF parsing error (like bad XRef), return 400 instead of 500
    if (message.includes("XRef") || message.includes("PDF") || message.includes("parse")) {
      return NextResponse.json({ error: "File PDF tidak dapat dibaca atau rusak. Silakan gunakan file PDF standar." }, { status: 400 });
    }
    
    const stack = error instanceof Error ? error.stack : undefined;
    return NextResponse.json({ error: message, stack }, { status: 500 });
  }
}
