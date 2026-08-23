import { publicEnv } from "@/lib/env";
import { serverEnv } from "@/lib/server-env";

export function turnstileConfigured(): boolean {
  return Boolean(publicEnv.turnstileSiteKey && serverEnv.turnstileSecretKey);
}

export async function verifyTurnstileToken(token: string, ip: string): Promise<boolean> {
  if (!turnstileConfigured()) return true;
  if (!token || token.length > 2048) return false;

  const body = new URLSearchParams();
  body.set("secret", serverEnv.turnstileSecretKey);
  body.set("response", token);
  if (ip && ip !== "unknown") body.set("remoteip", ip);

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 4000);
  try {
    const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
      signal: controller.signal,
    });
    if (!response.ok) return false;
    const payload = (await response.json()) as { success?: boolean };
    return payload.success === true;
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}
