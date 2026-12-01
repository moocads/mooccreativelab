import { openai } from "@ai-sdk/openai";
import { transcribe } from "ai";
import { MOMO_TRANSCRIBE_MODEL } from "@/lib/momo/config";
import { allowRequest, clientIp } from "@/lib/momo/guard";
import { MOMO_LIMITS } from "@/lib/momo/shared";

export const maxDuration = 30;

/** Voice input: audio in, text out. The audio is never stored. */
export async function POST(request: Request) {
  if (!process.env.OPENAI_API_KEY) return Response.json({ error: "unavailable" }, { status: 503 });
  if (!allowRequest(clientIp(request.headers))) return Response.json({ error: "rate_limited" }, { status: 429 });

  const form = await request.formData().catch(() => null);
  const audio = form?.get("audio");
  if (!(audio instanceof Blob) || audio.size === 0) return Response.json({ error: "bad_request" }, { status: 400 });
  if (audio.size > MOMO_LIMITS.maxAudioBytes) return Response.json({ error: "too_large" }, { status: 413 });

  try {
    const result = await transcribe({
      model: openai.transcription(MOMO_TRANSCRIBE_MODEL),
      audio: new Uint8Array(await audio.arrayBuffer()),
    });
    return Response.json({ text: result.text.trim().slice(0, MOMO_LIMITS.maxMessageChars) });
  } catch (error) {
    console.error("[momo] transcription failed", error);
    return Response.json({ error: "failed" }, { status: 502 });
  }
}
