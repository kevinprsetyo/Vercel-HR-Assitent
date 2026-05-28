import { redirect } from "next/navigation";

/**
 * Legacy route — redirect to setup so old bookmarks don't land on a broken page.
 * The real chat page now lives at /interview/chat/[sessionId]
 */
export default function LegacyChatPage() {
  redirect("/interview/setup");
}
