"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { LocationField } from "@/components/ui/LocationField";
import { HUB_SLUG, type LocationOption } from "@/lib/constants";
import { buildDemandHref } from "@/lib/place-resolve";

export function RoutePicker({
  options,
  catalogSlugs,
  defaultFrom = HUB_SLUG,
  defaultTo = "istanbul",
}: {
  options: LocationOption[];
  catalogSlugs: string[];
  defaultFrom?: string;
  defaultTo?: string;
}) {
  const router = useRouter();
  const [from, setFrom] = useState(defaultFrom);
  const [to, setTo] = useState(defaultTo);
  const [error, setError] = useState("");
  const [nudge, setNudge] = useState(0);

  const ready = Boolean(from && to);

  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!from || !to) {
      setError("Nereden ve nereye seçin.");
      return;
    }
    setError("");
    const href = buildDemandHref(from, to, catalogSlugs);
    if (!href) {
      setError("Geçerli bir rota seçin.");
      return;
    }
    router.push(href);
  }

  return (
    <form onSubmit={submit} className="picker-surface overflow-visible p-3 sm:p-6">
      <div className="grid gap-4 sm:grid-cols-[1fr_auto_1fr] sm:items-start sm:gap-6">
        <LocationField
          label="Nereden"
          value={from}
          options={options}
          onChange={(id) => {
            setFrom(id);
            setNudge((value) => value + 1);
          }}
        />
        <p
          key={nudge}
          className={`picker-arrow hidden pt-8 text-lg font-semibold text-accent sm:block ${nudge ? "is-nudge" : ""}`}
          aria-hidden="true"
        >
          →
        </p>
        <LocationField
          label="Nereye"
          value={to}
          options={options}
          onChange={(id) => {
            setTo(id);
            setNudge((value) => value + 1);
          }}
        />
      </div>
      <div className="mt-3 flex justify-end sm:mt-5">
        <button
          type="submit"
          className={`btn-premium inline-flex min-h-11 w-full items-center justify-center bg-accent px-7 py-3 text-sm font-bold uppercase tracking-wide text-navy hover:bg-accent-hover sm:min-h-12 sm:w-auto ${
            ready ? "opacity-100" : "opacity-80"
          }`}
        >
          Teklif Al
          <span className="btn-arrow ml-1" aria-hidden="true">
            →
          </span>
        </button>
      </div>
      {error ? <p className="mt-3 text-sm text-red-600">{error}</p> : null}
    </form>
  );
}