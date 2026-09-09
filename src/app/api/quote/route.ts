import { NextResponse } from "next/server";
import { deliverQuote, isTooFast, logQuoteEvent } from "@/lib/quote-delivery";
import { isHoneypotTriggered, validateQuote } from "@/lib/quote";
import { getClientIp, isQuoteRateLimited } from "@/lib/rate-limit";
import { quoteSecurityConfig } from "@/lib/server-env";
import { turnstileConfigured, verifyTurnstileToken } from "@/lib/turnstile";

export const runtime = "nodejs";

function methodNotAllowed() {
  return new NextResponse(JSON.stringify({ ok: false, error: "Method not allowed." }), {
    status: 405,
    headers: {
      Allow: "POST",
      "Content-Type": "application/json",
    },
  });
}

export function GET() {
  return methodNotAllowed();
}

export function PUT() {
  return methodNotAllowed();
}

export function PATCH() {
  return methodNotAllowed();
}

export function DELETE() {
  return methodNotAllowed();
}

export function OPTIONS() {
  return methodNotAllowed();
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    logQuoteEvent("quote_invalid_payload", { reason: "content-type" });
    return NextResponse.json({ ok: false, code: "invalid_payload", error: "Geçersiz içerik tipi." }, { status: 415 });
  }

  const declaredLength = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(declaredLength) && declaredLength > quoteSecurityConfig.maxBodyBytes) {
    logQuoteEvent("quote_invalid_payload", { reason: "body-too-large" });
    return NextResponse.json({ ok: false, code: "invalid_payload", error: "İstek çok büyük." }, { status: 413 });
  }

  const rate = await isQuoteRateLimited(request);
  if (rate.limited) {
    logQuoteEvent("quote_rate_limited", { adapter: rate.adapter });
    return NextResponse.json(
      { ok: false, code: "rate_limited", error: "Çok fazla deneme. Birkaç dakika sonra tekrar deneyin." },
      { status: 429 },
    );
  }

  let raw = "";
  try {
    raw = await request.text();
  } catch {
    logQuoteEvent("quote_invalid_payload", { reason: "unreadable-body" });
    return NextResponse.json({ ok: false, code: "invalid_payload", error: "Geçersiz istek." }, { status: 400 });
  }

  if (raw.length > quoteSecurityConfig.maxBodyBytes) {
    logQuoteEvent("quote_invalid_payload", { reason: "body-too-large" });
    return NextResponse.json({ ok: false, code: "invalid_payload", error: "İstek çok büyük." }, { status: 413 });
  }

  let body: unknown;
  try {
    body = JSON.parse(raw) as unknown;
  } catch {
    logQuoteEvent("quote_invalid_payload", { reason: "json" });
    return NextResponse.json({ ok: false, code: "invalid_payload", error: "Geçersiz JSON gövdesi." }, { status: 400 });
  }

  if (isHoneypotTriggered(body)) {
    logQuoteEvent("quote_honeypot_blocked");
    return NextResponse.json({
      ok: true,
      message: "Talebiniz alındı. Nakliye detayları için sizinle iletişime geçilecektir.",
    });
  }

  const result = validateQuote(body);
  if (!result.ok) {
    logQuoteEvent("quote_invalid_payload", { reason: "schema" });
    return NextResponse.json({ ok: false, code: "invalid_payload", errors: result.errors }, { status: 400 });
  }

  if (isTooFast(result.data.startedAt)) {
    logQuoteEvent("quote_invalid_payload", { reason: "too-fast" });
    return NextResponse.json(
      { ok: false, code: "invalid_payload", error: "Formu gönderirken bir sorun oluştu. Lütfen tekrar deneyin." },
      { status: 400 },
    );
  }

  if (turnstileConfigured()) {
    const ip = getClientIp(request);
    const ok = await verifyTurnstileToken(result.data.turnstileToken, ip);
    if (!ok) {
      logQuoteEvent("quote_challenge_failed");
      return NextResponse.json(
        { ok: false, code: "challenge_failed", error: "Doğrulama başarısız. Lütfen tekrar deneyin." },
        { status: 400 },
      );
    }
  }

  const delivery = await deliverQuote(result.data);
  if (!delivery.ok) {
    const error =
      delivery.code === "not_configured"
        ? "Talebiniz form üzerinden iletilemedi. Lütfen telefon veya WhatsApp ile ulaşın."
        : "Talebiniz iletilemedi. Lütfen telefon veya WhatsApp ile tekrar deneyin.";
    return NextResponse.json({ ok: false, code: delivery.code, error }, { status: 503 });
  }

  logQuoteEvent("quote_success");

  return NextResponse.json({
    ok: true,
    message: "Talebiniz alındı. Nakliye detayları için sizinle iletişime geçilecektir.",
  });
}
