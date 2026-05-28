/**
 * PDF text extraction wrapper.
 *
 * pdf-parse v1.x has a known quirk: when imported at the top level in some
 * environments it tries to read a test PDF from disk during module
 * initialisation. We use a dynamic require() inside the function body to
 * defer that side-effect until the function is actually called (at runtime,
 * inside a Node.js API Route), which avoids the crash.
 */
export async function extractTextFromPdf(buffer: Buffer): Promise<string> {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const pdf = require("pdf-parse") as (buf: Buffer) => Promise<{ text: string }>;
  const parsed = await pdf(buffer);
  return parsed.text.replace(/\s+\n/g, "\n").trim();
}
