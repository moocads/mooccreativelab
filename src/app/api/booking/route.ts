import { z } from "zod";
import { strapiConfigured } from "@/lib/strapi";
import { emailConfigured, sendEmail } from "@/lib/email";
import { allowRequest, clientIp, hashIp } from "@/lib/momo/guard";
import { BOOKING, isOpenSlot, slotEnd } from "@/lib/booking/slots";
import { createBooking, listBookedStarts, markBookingEmailed } from "@/lib/booking/store";
import { adminEmail, clientEmail } from "@/lib/booking/emails";

const optional = (max: number) => z.string().trim().max(max).optional().transform((value) => value || undefined);

const schema = z.object({
  startAt: z.string().datetime(),
  timeZone: z.string().trim().min(1).max(64),
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(200),
  company: z.string().trim().min(1).max(150),
  role: optional(100),
  phone: optional(40),
  contactMethod: z.enum(["video", "phone", "wechat", "whatsapp"]),
  contactDetail: optional(100),
  clientType: z.enum(["company", "agency"]),
  service: z.enum(["enterprise", "website", "shopify", "other"]).default("enterprise"),
  message: optional(2000),
  locale: z.enum(["en", "zh"]),
  sourcePage: optional(200),
  /** Honeypot: hidden field that people never fill in. */
  website: z.string().max(0).optional(),
});

const json = (body: unknown, status: number) => Response.json(body, { status });

function validTimeZone(timeZone: string) {
  try {
    new Intl.DateTimeFormat("en-US", { timeZone });
    return true;
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  if (!strapiConfigured()) return json({ error: "unavailable" }, 503);

  const ip = clientIp(request.headers);
  if (!allowRequest(`booking:${ip}`, 5)) return json({ error: "rate_limited" }, 429);

  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return json({ error: "bad_request" }, 400);
  // `website` is the honeypot; the schema already rejects it when filled.
  const { timeZone, ...rest } = parsed.data;
  delete rest.website;
  const input = rest;
  if ((input.contactMethod === "wechat" || input.contactMethod === "whatsapp" || input.contactMethod === "phone") && !input.contactDetail && !input.phone) {
    return json({ error: "contact_detail_required" }, 400);
  }

  const now = new Date();
  const startAt = new Date(input.startAt).toISOString();
  const booked = await listBookedStarts(now.toISOString(), new Date(now.getTime() + (BOOKING.horizonDays + 1) * 86_400_000).toISOString());
  if (!isOpenSlot(startAt, now, booked)) return json({ error: "slot_taken" }, 409);

  const booking = {
    ...input,
    startAt,
    endAt: slotEnd(startAt),
    durationMinutes: BOOKING.slotMinutes,
    visitorTimezone: validTimeZone(timeZone) ? timeZone : BOOKING.timeZone,
    ipHash: hashIp(ip),
  };
  const documentId = await createBooking(booking);

  // The booking is saved even if email fails; MOOC still sees it in Strapi.
  if (emailConfigured()) {
    const results = await Promise.allSettled([sendEmail(clientEmail({ ...booking, documentId })), sendEmail(adminEmail({ ...booking, documentId }))]);
    results.filter((result) => result.status === "rejected").forEach((result) => console.error("[booking] email failed", (result as PromiseRejectedResult).reason));
    if (results.every((result) => result.status === "fulfilled")) await markBookingEmailed(documentId).catch(() => undefined);
  } else {
    console.warn("[booking] email not configured; booking saved without notifications", documentId);
  }

  return json({ ok: true, startAt: booking.startAt, endAt: booking.endAt }, 201);
}
