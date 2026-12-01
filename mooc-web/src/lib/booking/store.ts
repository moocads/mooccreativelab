import "server-only";
import { strapiFetch } from "@/lib/strapi";

/** Strapi data access for call bookings (collection `call-bookings` in mooc-cms). */

export type ContactMethod = "video" | "phone" | "wechat" | "whatsapp";
export type ClientType = "company" | "agency";

export type BookingInput = {
  startAt: string;
  endAt: string;
  durationMinutes: number;
  visitorTimezone: string;
  name: string;
  email: string;
  company: string;
  role?: string;
  phone?: string;
  contactMethod: ContactMethod;
  contactDetail?: string;
  clientType: ClientType;
  service: "enterprise" | "website" | "shopify" | "other";
  message?: string;
  locale: "en" | "zh";
  sourcePage?: string;
  ipHash: string;
};

type Many<T> = { data: T[] };
type One<T> = { data: T };

/** UTC ISO starts of confirmed bookings in [from, to]. */
export async function listBookedStarts(from: string, to: string): Promise<string[]> {
  const query = new URLSearchParams({
    "filters[status][$eq]": "confirmed",
    "filters[startAt][$gte]": from,
    "filters[startAt][$lte]": to,
    "fields[0]": "startAt",
    "pagination[pageSize]": "500",
  });
  const result = await strapiFetch<Many<{ startAt: string }>>(`/call-bookings?${query}`);
  return result.data.map((item) => item.startAt);
}

export async function createBooking(input: BookingInput): Promise<string> {
  const data = Object.fromEntries(Object.entries(input).filter(([, value]) => value !== undefined && value !== ""));
  const result = await strapiFetch<One<{ documentId: string }>>("/call-bookings", {
    method: "POST",
    body: { data: { ...data, status: "confirmed", emailSent: false } },
  });
  return result.data.documentId;
}

export async function markBookingEmailed(documentId: string) {
  await strapiFetch(`/call-bookings/${documentId}`, { method: "PUT", body: { data: { emailSent: true } } });
}
