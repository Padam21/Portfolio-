import { createHash } from "node:crypto";

/**
 * Dependency-free sliding-window rate limiter, keyed by hashed IP.
 *
 * Per-instance and in-memory: on serverless each warm instance keeps its own
 * window, which is fine for a portfolio — the honeypot, time-trap and Resend's
 * own quotas are the real defense. To harden later, implement `RateLimiter`
 * against Upstash Redis and swap it in `app/api/contact/route.ts`.
 */
export interface RateLimiter {
  /** Returns true when the caller is within the allowance. */
  check(key: string): boolean;
}

const WINDOW_MS = 60 * 60 * 1000;
const MAX_PER_WINDOW = 5;

const hits = new Map<string, number[]>();

export const memoryRateLimiter: RateLimiter = {
  check(key: string): boolean {
    const now = Date.now();
    const cutoff = now - WINDOW_MS;
    const seen = (hits.get(key) ?? []).filter((t) => t > cutoff);
    if (seen.length >= MAX_PER_WINDOW) {
      hits.set(key, seen);
      return false;
    }
    seen.push(now);
    hits.set(key, seen);
    // Lazy prune so the map cannot grow unbounded.
    if (hits.size > 500) {
      for (const [k, times] of hits) {
        if (times.every((t) => t <= cutoff)) hits.delete(k);
      }
    }
    return true;
  },
};

/** Privacy-preserving key: we never store raw IPs. */
export function clientKey(request: Request): string {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  return createHash("sha256").update(ip).digest("hex");
}
