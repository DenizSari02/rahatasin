"use client";

import { useEffect, useRef, useState } from "react";
import { TrackedCta } from "@/components/analytics/TrackedCta";
import { TurnstileField, hasTurnstileSiteKey } from "@/components/quote/TurnstileField";
import { LocationField } from "@/components/ui/LocationField";
import { trackAdsConversion, trackEvent } from "@/lib/analytics";
import { hasPhone, hasWhatsapp, phoneHref } from "@/lib/company";
import {
  elevatorOptions,
  floorOptions,
  homeTypes,
  HUB_SLUG,
  moveTypes,
  needOptions,
  type LocationOption,
} from "@/lib/constants";
import { utmFromLocation } from "@/lib/utm";
import { quoteWhatsappMessage, whatsappUrl } from "@/lib/whatsapp";

type Props = {
  options: LocationOption[];
  defaultFrom?: string;
  defaultTo?: string;
  routeSlug?: string;
  heading?: string;
  lead?: string;
  submitLabel?: string;
};

type QuoteErrors = Partial<Record<string, string>>;

const initial = {
  name: "",
  phone: "",
  from: HUB_SLUG,
  to: "",
  moveType: "Evden eve nakliyat",
  homeType: "",
  originFloor: "",
  destFloor: "",
  buildingElevator: "",
  facadeLiftNeeded: "",
  packingNeeded: "",
  specialItems: "",
  date: "",
  notes: "",
  website: "",
};

export function QuoteForm({
  options,
  defaultFrom = HUB_SLUG,
  defaultTo = "",
  routeSlug = "",
  heading,
  lead,
  submitLabel = "Fiyat Teklifi İste",
}: Props) {
  const startedAt = useRef(Date.now());
  const startedTracked = useRef(false);
  const [form, setForm] = useState({ ...initial, from: defaultFrom, to: defaultTo });
  const [errors, setErrors] = useState<QuoteErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "ok" | "fail" | "fallback">("idle");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState<typeof form | null>(null);
  const [turnstileToken, setTurnstileToken] = useState("");
  const showHomeType = form.moveType === "Evden eve nakliyat";

  function update(field: keyof typeof form, value: string) {
    if (!startedTracked.current) {
      startedTracked.current = true;
      trackEvent("quote_form_start", {
        origin: form.from,
        destination: form.to,
        routeSlug: routeSlug || undefined,
      });
    }
    setForm((current) => ({ ...current, [field]: value }));
  }

  useEffect(() => {
    setForm((current) => ({ ...current, from: defaultFrom, to: defaultTo }));
  }, [defaultFrom, defaultTo]);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setErrors({});
    setMessage("");

    if (hasTurnstileSiteKey() && !turnstileToken) {
      setStatus("fail");
      setMessage("Doğrulama yükleniyor. Birkaç saniye sonra tekrar deneyin.");
      return;
    }

    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          phone: form.phone,
          from: form.from,
          to: form.to,
          moveType: form.moveType,
          homeType: showHomeType ? form.homeType : "",
          originFloor: form.originFloor,
          destFloor: form.destFloor,
          buildingElevator: form.buildingElevator,
          facadeLiftNeeded: form.facadeLiftNeeded,
          packingNeeded: form.packingNeeded,
          specialItems: form.specialItems,
          date: form.date,
          notes: form.notes,
          website: form.website,
          routeSlug,
          originProvince: "",
          originDistrict: "",
          destinationProvince: "",
          destinationDistrict: "",
          startedAt: startedAt.current,
          utm: utmFromLocation(),
          turnstileToken,
        }),
      });
      const payload = (await response.json()) as {
        ok: boolean;
        message?: string;
        errors?: QuoteErrors;
        error?: string;
        code?: string;
      };

      if (!response.ok || !payload.ok) {
        const analytics = {
          origin: form.from,
          destination: form.to,
          routeSlug: routeSlug || undefined,
        };
        if (payload.code === "rate_limited" || response.status === 429) {
          trackEvent("quote_rate_limited", analytics);
        } else if (payload.code === "challenge_failed") {
          trackEvent("quote_challenge_failed", analytics);
        } else if (payload.code === "not_configured" || payload.code === "webhook_failed") {
          trackEvent("quote_delivery_failed", analytics);
          setStatus("fallback");
          setMessage(
            payload.code === "not_configured"
              ? "Form şu anda otomatik iletilemiyor. Talebinizi kaybetmemek için WhatsApp ile gönderin."
              : "Talebiniz form üzerinden iletilemedi. WhatsApp ile göndererek devam edin.",
          );
          return;
        } else {
          trackEvent("quote_invalid_payload", analytics);
        }
        setStatus("fail");
        setErrors(payload.errors ?? {});
        setMessage(payload.error ?? "Formu kontrol edin.");
        return;
      }

      trackEvent("quote_form_submit", {
        origin: form.from,
        destination: form.to,
        routeSlug: routeSlug || undefined,
      });
      trackEvent("quote_success", {
        origin: form.from,
        destination: form.to,
        routeSlug: routeSlug || undefined,
      });
      trackAdsConversion();
      setSubmitted(form);
      setStatus("ok");
      setMessage(payload.message ?? "Talebiniz alındı.");
      setForm({ ...initial, from: defaultFrom, to: defaultTo });
      setTurnstileToken("");
      startedAt.current = Date.now();
    } catch {
      setStatus("fail");
      setMessage("Bağlantı hatası. Lütfen tekrar deneyin.");
    }
  }

  function whatsappHrefFor(data: typeof form) {
    if (!hasWhatsapp()) return "";
    const fromName = options.find((item) => item.slug === data.from)?.name ?? data.from;
    const toName = options.find((item) => item.slug === data.to)?.name ?? data.to;
    return whatsappUrl(
      quoteWhatsappMessage({
        name: data.name,
        fromName,
        toName,
        moveType: data.moveType,
        homeType: data.homeType,
        originFloor: data.originFloor,
        destFloor: data.destFloor,
        date: data.date,
        specialItems: data.specialItems,
        notes: data.notes,
      }),
    );
  }

  if (status === "ok" && submitted) {
    const wa = whatsappHrefFor(submitted);

    return (
      <div className="rounded-2xl border border-emerald-200 bg-white p-6">
        <div className="success-mark mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-2xl text-emerald-700" aria-hidden="true">
          ✓
        </div>
        <h3 className="text-lg font-semibold text-navy">Talebiniz alındı</h3>
        <p className="mt-2 text-sm leading-6 text-muted">{message}</p>
        {wa ? (
          <TrackedCta
            href={wa}
            event="whatsapp_click"
            params={{ origin: submitted.from, destination: submitted.to, routeSlug }}
            className="mt-5 inline-flex rounded-lg bg-[#128C7E] px-5 py-3 text-sm font-semibold text-white"
            external
          >
            WhatsApp ile devam et
          </TrackedCta>
        ) : null}
        <button
          type="button"
          className="mt-4 block text-sm font-medium text-navy underline"
          onClick={() => {
            setStatus("idle");
            setSubmitted(null);
            setMessage("");
          }}
        >
          Yeni talep gönder
        </button>
      </div>
    );
  }

  if (status === "fallback") {
    const wa = whatsappHrefFor(form);
    const phone = hasPhone() ? phoneHref() : "";
    return (
      <div className="rounded-2xl border border-navy/15 bg-white p-6">
        <h3 className="text-lg font-semibold text-navy">Talebinizi WhatsApp ile gönderin</h3>
        <p className="mt-2 text-sm leading-6 text-muted">{message}</p>
        <div className="mt-5 flex flex-wrap gap-3">
          {wa ? (
            <TrackedCta
              href={wa}
              event="whatsapp_click"
              params={{ origin: form.from, destination: form.to, routeSlug }}
              className="inline-flex rounded-lg bg-[#128C7E] px-5 py-3 text-sm font-semibold text-white"
              external
            >
              WhatsApp ile Gönder
            </TrackedCta>
          ) : null}
          {phone ? (
            <TrackedCta
              href={phone}
              event="phone_click"
              className="inline-flex rounded-lg bg-navy px-5 py-3 text-sm font-semibold text-white"
            >
              Telefonla ulaş
            </TrackedCta>
          ) : null}
        </div>
        <button
          type="button"
          className="mt-4 block text-sm font-medium text-navy underline"
          onClick={() => {
            setStatus("idle");
            setMessage("");
          }}
        >
          Forma dön
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="relative grid gap-4 border-t border-navy/10 bg-transparent pt-2 sm:pt-0">
      {heading ? <h2 className="text-lg font-bold text-navy">{heading}</h2> : null}
      {lead ? <p className={heading ? "-mt-1 text-sm leading-6 text-muted" : "text-sm leading-6 text-muted"}>{lead}</p> : null}
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label>
          Website
          <input
            tabIndex={-1}
            autoComplete="off"
            value={form.website}
            onChange={(e) => update("website", e.target.value)}
          />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <LocationField label="Nereden" value={form.from} options={options} onChange={(id) => update("from", id)} />
          {errors.from ? <p className="mt-1 text-xs text-red-600">{errors.from}</p> : null}
        </div>
        <div>
          <LocationField
            label="Nereye"
            value={form.to}
            options={options}
            allowEmpty={!defaultTo}
            onChange={(id) => update("to", id)}
          />
          {errors.to ? <p className="mt-1 text-xs text-red-600">{errors.to}</p> : null}
        </div>
        <Field label="Taşınma türü" error={errors.moveType}>
          <select value={form.moveType} onChange={(e) => update("moveType", e.target.value)} className={inputClass}>
            {moveTypes.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </Field>
        {showHomeType ? (
          <Field label="Ev tipi" error={errors.homeType}>
            <select value={form.homeType} onChange={(e) => update("homeType", e.target.value)} className={inputClass}>
              <option value="">Seçin</option>
              {homeTypes.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </Field>
        ) : null}
        <Field label="Çıkış katı" error={errors.originFloor}>
          <select value={form.originFloor} onChange={(e) => update("originFloor", e.target.value)} className={inputClass}>
            <option value="">Seçin</option>
            {floorOptions.map((item) => (
              <option key={`from-${item}`} value={item}>
                {item}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Varış katı" error={errors.destFloor}>
          <select value={form.destFloor} onChange={(e) => update("destFloor", e.target.value)} className={inputClass}>
            <option value="">Seçin</option>
            {floorOptions.map((item) => (
              <option key={`to-${item}`} value={item}>
                {item}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Bina asansörü" error={errors.buildingElevator}>
          <select
            value={form.buildingElevator}
            onChange={(e) => update("buildingElevator", e.target.value)}
            className={inputClass}
          >
            <option value="">Seçin</option>
            {elevatorOptions.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Dış cephe taşıma asansörü ihtiyacı" error={errors.facadeLiftNeeded}>
          <select
            value={form.facadeLiftNeeded}
            onChange={(e) => update("facadeLiftNeeded", e.target.value)}
            className={inputClass}
          >
            <option value="">Seçin</option>
            {needOptions.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Paketleme ihtiyacı" error={errors.packingNeeded}>
          <select value={form.packingNeeded} onChange={(e) => update("packingNeeded", e.target.value)} className={inputClass}>
            <option value="">Seçin</option>
            {needOptions.map((item) => (
              <option key={`pack-${item}`} value={item}>
                {item}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Taşınma tarihi" error={errors.date}>
          <input required type="date" value={form.date} onChange={(e) => update("date", e.target.value)} className={inputClass} />
        </Field>
      </div>
      <p className="text-xs leading-5 text-muted">
        Dış cephe asansörü, paketleme, sigorta veya montaj ihtiyacı formda bilgi olarak alınır. Bu sayfada bu hizmetler
        için kesin vaat verilmez.
      </p>
      <Field label="Özel eşyalar" error={errors.specialItems}>
        <textarea
          value={form.specialItems}
          onChange={(e) => update("specialItems", e.target.value)}
          className={`${inputClass} min-h-20`}
          placeholder="Piyano, antika, akvaryum, büyük dolap vb. varsa yazın"
        />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Ad Soyad" error={errors.name}>
          <input
            required
            autoComplete="name"
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            className={inputClass}
            placeholder="Adınız Soyadınız"
          />
        </Field>
        <Field label="Telefon" error={errors.phone}>
          <input
            required
            autoComplete="tel"
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            className={inputClass}
            placeholder="05xx xxx xx xx"
            inputMode="tel"
          />
        </Field>
      </div>
      <Field label="Ek not" error={errors.notes}>
        <textarea
          value={form.notes}
          onChange={(e) => update("notes", e.target.value)}
          className={`${inputClass} min-h-20`}
          placeholder="Site girişi, dar merdiven, tercih ettiğiniz saat aralığı"
        />
      </Field>
      {errors.form ? <p className="text-sm text-red-600">{errors.form}</p> : null}
      {hasTurnstileSiteKey() ? <TurnstileField onToken={setTurnstileToken} /> : null}
      <button
        type="submit"
        disabled={status === "submitting"}
        className="btn-premium inline-flex items-center justify-center rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-navy hover:bg-accent-hover disabled:opacity-70"
      >
        {status === "submitting" ? (
          "Gönderiliyor..."
        ) : (
          <>
            {submitLabel}
            <span className="btn-arrow" aria-hidden="true">
              →
            </span>
          </>
        )}
      </button>
      {message && status === "fail" ? (
        <div className="space-y-3">
          <p className="text-sm text-red-700">{message}</p>
          {status === "fail" && (hasPhone() || hasWhatsapp()) ? (
            <div className="flex flex-wrap gap-3">
              {hasWhatsapp() ? (
                <TrackedCta
                  href={whatsappHrefFor(form)}
                  event="whatsapp_click"
                  className="inline-flex rounded-lg bg-[#128C7E] px-4 py-2.5 text-sm font-semibold text-white"
                  external
                >
                  WhatsApp ile Gönder
                </TrackedCta>
              ) : null}
              {hasPhone() ? (
                <TrackedCta
                  href={phoneHref()}
                  event="phone_click"
                  className="inline-flex rounded-lg bg-navy px-4 py-2.5 text-sm font-semibold text-white"
                >
                  Telefonla ulaş
                </TrackedCta>
              ) : null}
            </div>
          ) : null}
        </div>
      ) : null}
    </form>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="field-premium block text-sm font-medium text-navy">
      <span className="field-label">{label}</span>
      <div className="mt-1">{children}</div>
      {error ? <span className="mt-1 block text-xs font-normal text-red-600">{error}</span> : null}
    </label>
  );
}

const inputClass =
  "field-control min-h-11 w-full rounded-lg border border-navy/15 bg-white px-3 py-3 text-sm font-normal text-navy outline-none ring-accent/25 focus:border-navy/30 focus:ring-2";
