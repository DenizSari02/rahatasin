import { createHash } from "crypto";
import { quoteSecurityConfig, serverEnv } from "@/lib/server-env";

export type RateLimitAdapterName = "memory" | "redis";

export type RateLimitAdapter = {
  name: RateLimitAdapterName;
  hit: (bucket: string, windowMs: number, max: number) => Promise<boolean>;
};

const memoryHits = new Map<string, number[]>();

const memoryAdapter: RateLimitAdapter = {
  name: "memory",
  async hit(bucket, windowMs, max) {
    const now = Date.now();
    const recent = (memoryHits.get(bucket) ?? []).filter((stamp) => now - stamp < windowMs);
    if (recent.length >= max) {
      memoryHits.set(bucket, recent);
      return true;
    }
    recent.push(now);
    memoryHits.set(bucket, recent);
    return false;
  },
};

const redisAdapter: RateLimitAdapter = {
  name: "redis",
  async hit(bucket, windowMs, max) {
    const url = serverEnv.rateLimitRedisUrl;
    const token = serverEnv.rateLimitRedisToken;
    if (!url.startsWith("https://") || !token) {
      return memoryAdapter.hit(bucket, windowMs, max);
    }
    const key = `quote-rl:${bucket}`;
    const response = await fetch(`${url.replace(/\/$/, "")}/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([
        ["INCR", key],
        ["PEXPIRE", key, String(windowMs), "NX"],
      ]),
    });
    if (!response.ok) {
      return memoryAdapter.hit(bucket, windowMs, max);
    }
    const payload = (await response.json()) as Array<{ result?: number }>;
    const count = Number(payload[0]?.result ?? 0);
    return count > max;
  },
};

export function getRateLimitAdapter(): RateLimitAdapter {
  const url = serverEnv.rateLimitRedisUrl;
  const token = serverEnv.rateLimitRedisToken;
  if (url.startsWith("https://") && token) return redisAdapter;
  return memoryAdapter;
}

export function hashClientKey(ip: string): string {
  return createHash("sha256").update(`quote:${ip}`).digest("hex").slice(0, 24);
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

export async function isQuoteRateLimited(request: Request): Promise<{
  limited: boolean;
  adapter: RateLimitAdapterName;
}> {
  const adapter = getRateLimitAdapter();
  const bucket = hashClientKey(getClientIp(request));
  const limited = await adapter.hit(
    bucket,
    quoteSecurityConfig.rateLimitWindowMs,
    quoteSecurityConfig.rateLimitMax,
  );
  return { limited, adapter: adapter.name };
}
