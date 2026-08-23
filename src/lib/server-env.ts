function read(value: string | undefined): string {
  return typeof value === "string" ? value.trim() : "";
}

/** Server-only secrets. Do not import from Client Components. */
export const serverEnv = {
  quoteWebhookUrl: read(process.env.QUOTE_WEBHOOK_URL),
  quoteEmailTo: read(process.env.QUOTE_EMAIL_TO),
  turnstileSecretKey: read(process.env.TURNSTILE_SECRET_KEY),
  rateLimitRedisUrl: read(process.env.RATE_LIMIT_REDIS_URL),
  rateLimitRedisToken: read(process.env.RATE_LIMIT_REDIS_TOKEN),
};

export const quoteSecurityConfig = {
  maxBodyBytes: 8_192,
  minSubmitMs: 2_500,
  maxSubmitMs: 1000 * 60 * 60 * 12,
  rateLimitWindowMs: 1000 * 60 * 10,
  rateLimitMax: 5,
  allowedMethods: ["POST"] as const,
};
