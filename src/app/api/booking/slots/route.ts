import { connection } from "next/server";
import { strapiConfigured } from "@/lib/strapi";
import { BOOKING, availableSlots } from "@/lib/booking/slots";
import { listBookedStarts } from "@/lib/booking/store";

/** Open call slots (UTC ISO). Without Strapi (local dev) every slot is shown, but booking returns 503. */
export async function GET() {
  await connection();
  const now = new Date();
  let booked: string[] = [];
  if (strapiConfigured()) {
    try {
      const horizon = new Date(now.getTime() + (BOOKING.horizonDays + 1) * 86_400_000);
      booked = await listBookedStarts(now.toISOString(), horizon.toISOString());
    } catch (error) {
      console.error("[booking] could not load booked slots", error);
      return Response.json({ error: "unavailable" }, { status: 503 });
    }
  }
  return Response.json(
    { timeZone: BOOKING.timeZone, slotMinutes: BOOKING.slotMinutes, slots: availableSlots(now, booked) },
    { headers: { "Cache-Control": "no-store" } },
  );
}
