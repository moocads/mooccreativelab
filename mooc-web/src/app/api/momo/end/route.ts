import { after } from "next/server";
import { z } from "zod";
import { strapiConfigured } from "@/lib/strapi";
import { finishConversation } from "@/lib/momo/extract";
import { findConversation } from "@/lib/momo/store";

export const maxDuration = 60;

/**
 * Called by the widget when the visitor closes Momo or leaves the page (sendBeacon).
 * Runs the extraction after the response so the browser is never kept waiting.
 */
export async function POST(request: Request) {
  if (!strapiConfigured() || !process.env.OPENAI_API_KEY) return new Response(null, { status: 204 });
  const body = await request.text().catch(() => "");
  const parsed = z.object({ sessionId: z.string().uuid() }).safeParse((() => { try { return JSON.parse(body); } catch { return null; } })());
  if (!parsed.success) return new Response(null, { status: 400 });

  after(async () => {
    try {
      const conversation = await findConversation(parsed.data.sessionId);
      if (conversation && conversation.status === "active") await finishConversation(conversation);
    } catch (error) {
      console.error("[momo] finish conversation failed", error);
    }
  });
  return new Response(null, { status: 202 });
}
