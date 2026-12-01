// Run with: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { BOOKING, availableSlots, isOpenSlot, slotEnd, zonedTime } from "./slots.ts";

test("Toronto wall-clock times convert across DST", () => {
  assert.equal(zonedTime(2026, 12, 1, 10 * 60, "America/Toronto").toISOString(), "2026-12-01T15:00:00.000Z"); // EST
  assert.equal(zonedTime(2026, 7, 1, 10 * 60, "America/Toronto").toISOString(), "2026-07-01T14:00:00.000Z"); // EDT
});

test("slots are weekdays 10:00–17:00 Toronto, 30 min, 24h notice", () => {
  const now = new Date("2026-11-30T15:00:00Z"); // Mon 10:00 Toronto
  const slots = availableSlots(now);
  assert.equal(slots[0], "2026-12-01T15:00:00.000Z"); // Tue 10:00, exactly 24h later
  assert.ok(slots.includes("2026-12-01T21:30:00.000Z")); // Tue 16:30 (last slot)
  assert.ok(!slots.includes("2026-12-01T22:00:00.000Z")); // 17:00 is closed
  assert.ok(!slots.some((s) => s.startsWith("2026-12-05") || s.startsWith("2026-12-06"))); // weekend
  const perDay = (BOOKING.endMinute - BOOKING.startMinute) / BOOKING.slotMinutes;
  assert.equal(slots.filter((s) => s.startsWith("2026-12-02")).length, perDay);
});

test("booked and invalid slots are rejected", () => {
  const now = new Date("2026-11-30T15:00:00Z");
  const booked = ["2026-12-02T15:00:00.000Z"];
  assert.equal(isOpenSlot("2026-12-02T15:00:00.000Z", now, booked), false);
  assert.equal(isOpenSlot("2026-12-02T15:30:00.000Z", now, booked), true);
  assert.equal(isOpenSlot("2026-12-02T15:10:00.000Z", now), false);
  assert.equal(isOpenSlot("not a date", now), false);
  assert.equal(slotEnd("2026-12-02T15:30:00.000Z"), "2026-12-02T16:00:00.000Z");
});
