import { redirect } from "next/navigation";

/**
 * Legacy route — redirect to setup so old bookmarks don't land on a broken page.
 * The real result page now lives at /result/[sessionId]
 */
export default function LegacyResultPage() {
  redirect("/interview/setup");
}
