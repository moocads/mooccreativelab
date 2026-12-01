/**
 * Call booking availability: pure functions, no imports (safe on server and client, unit-tested).
 * All business hours are in MOOC's time zone; slots are exchanged as UTC ISO strings and shown
 * to the visitor in their own time zone.
 */

export const BOOKING = {
  timeZone: "America/Toronto",
  /** 1 = Monday … 5 = Friday (JS getUTCDay numbering on the local calendar date). */
  weekdays: [1, 2, 3, 4, 5] as readonly number[],
  /** First slot starts 10:00, last slot ends 17:00 (local). */
  startMinute: 10 * 60,
  endMinute: 17 * 60,
  slotMinutes: 30,
  /** Earliest bookable slot: this many hours from now. */
  minNoticeHours: 24,
  /** How many calendar days ahead the calendar shows. */
  horizonDays: 21,
} as const;

type BookingRules = Omit<typeof BOOKING, "weekdays"> & { weekdays: readonly number[] };

/** Minutes the zone is ahead of UTC at this instant (e.g. Toronto in winter = -300). */
export function timeZoneOffsetMinutes(date: Date, timeZone: string): number {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).formatToParts(date);
  const get = (type: string) => Number(parts.find((part) => part.type === type)?.value);
  const asUtc = Date.UTC(get("year"), get("month") - 1, get("day"), get("hour"), get("minute"), get("second"));
  return Math.round((asUtc - date.getTime()) / 60_000);
}

/** A wall-clock time in a time zone → the matching UTC instant (handles DST changes). */
export function zonedTime(year: number, month: number, day: number, minuteOfDay: number, timeZone: string): Date {
  const guess = Date.UTC(year, month - 1, day, 0, minuteOfDay);
  const first = guess - timeZoneOffsetMinutes(new Date(guess), timeZone) * 60_000;
  const second = guess - timeZoneOffsetMinutes(new Date(first), timeZone) * 60_000;
  return new Date(second);
}

/** The calendar date (year, month, day) of an instant in a time zone. */
export function zonedDate(date: Date, timeZone: string): { year: number; month: number; day: number } {
  const parts = new Intl.DateTimeFormat("en-US", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(date);
  const get = (type: string) => Number(parts.find((part) => part.type === type)?.value);
  return { year: get("year"), month: get("month"), day: get("day") };
}

/**
 * Every open slot start (UTC ISO, ascending) from `now` through the horizon,
 * minus slots that are already booked (`booked` = UTC ISO starts).
 */
export function availableSlots(now: Date, booked: readonly string[] = [], rules: BookingRules = BOOKING): string[] {
  const taken = new Set(booked.map((iso) => new Date(iso).getTime()));
  const earliest = now.getTime() + rules.minNoticeHours * 3_600_000;
  const today = zonedDate(now, rules.timeZone);
  const slots: string[] = [];
  for (let offset = 0; offset <= rules.horizonDays; offset += 1) {
    const calendar = new Date(Date.UTC(today.year, today.month - 1, today.day + offset));
    if (!rules.weekdays.includes(calendar.getUTCDay())) continue;
    for (let minute = rules.startMinute; minute + rules.slotMinutes <= rules.endMinute; minute += rules.slotMinutes) {
      const start = zonedTime(calendar.getUTCFullYear(), calendar.getUTCMonth() + 1, calendar.getUTCDate(), minute, rules.timeZone);
      if (start.getTime() < earliest || taken.has(start.getTime())) continue;
      slots.push(start.toISOString());
    }
  }
  return slots;
}

/** True when `startIso` is exactly one of the currently open slots. */
export function isOpenSlot(startIso: string, now: Date, booked: readonly string[] = [], rules: BookingRules = BOOKING): boolean {
  const time = new Date(startIso).getTime();
  if (Number.isNaN(time)) return false;
  return availableSlots(now, booked, rules).some((slot) => new Date(slot).getTime() === time);
}

export function slotEnd(startIso: string, rules: BookingRules = BOOKING): string {
  return new Date(new Date(startIso).getTime() + rules.slotMinutes * 60_000).toISOString();
}
