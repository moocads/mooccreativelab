import "server-only";
import { createHash } from "node:crypto";
import { MOMO_IP_REQUESTS_PER_MINUTE } from "./config";

/** Client IP from the hosting proxy headers. */
export function clientIp(headers: Headers): string {
  return headers.get("x-forwarded-for")?.split(",")[0]?.trim() || headers.get("x-real-ip") || "unknown";
}

/** Store only a salted hash of the IP (privacy), enough to spot abuse. */
export function hashIp(ip: string): string {
  const salt = process.env.MOMO_IP_SALT || process.env.STRAPI_API_TOKEN || "momo";
  return createHash("sha256").update(`${salt}:${ip}`).digest("hex").slice(0, 32);
}

const hits = new Map<string, number[]>();

/** Sliding one-minute window per IP. In-memory, so it is per server instance — a first line of defence only. */
export function allowRequest(ip: string, limit = MOMO_IP_REQUESTS_PER_MINUTE): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((time) => now - time < 60_000);
  if (recent.length >= limit) {
    hits.set(ip, recent);
    return false;
  }
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return true;
}
