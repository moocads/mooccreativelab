/** Minimal iCalendar (.ics) invite for a booked call. Pure, no imports. */

const stamp = (iso: string) => iso.replace(/[-:]/g, "").replace(/\.\d{3}/, "");
const escapeText = (value: string) => value.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");

/** Fold lines longer than 75 octets (RFC 5545), approximated by characters. */
const fold = (line: string) => line.match(/.{1,73}/g)?.join("\r\n ") ?? line;

export function bookingIcs(input: { uid: string; startAt: string; endAt: string; summary: string; description: string; organizerEmail: string; now?: Date }): string {
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//MOOC Creative Lab//Call Booking//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${input.uid}`,
    `DTSTAMP:${stamp((input.now ?? new Date()).toISOString())}`,
    `DTSTART:${stamp(input.startAt)}`,
    `DTEND:${stamp(input.endAt)}`,
    `SUMMARY:${escapeText(input.summary)}`,
    `DESCRIPTION:${escapeText(input.description)}`,
    `ORGANIZER;CN=MOOC Creative Lab:mailto:${input.organizerEmail}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  return lines.map(fold).join("\r\n") + "\r\n";
}
