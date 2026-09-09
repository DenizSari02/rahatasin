"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { LocationField } from "@/components/ui/LocationField";
import type { LocationOption } from "@/lib/constants";
import { buildDemandHref } from "@/lib/place-resolve";

export function HubDemandPicker({
  originId,
  originName,
  options,
  catalogSlugs,
}: {
  originId: string;
  originName: string;
  options: LocationOption[];
  catalogSlugs: string[];
}) {
  const router = useRouter();
  const [to, setTo] = useState("");
  const [error, setError] = useState("");

  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!to) {
      setError("Varış noktası seçin. Şehir içi sevkiyat için aynı ili seçebilirsiniz.");
      return;
    }
    const href = buildDemandHref(originId, to, catalogSlugs);
    if (!href) {
      setError("Geçerli bir rota seçin.");
      return;
    }
    router.push(href);
  }

  return (
    <form onSubmit={submit} className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
      <LocationField
        label={`${originName}’dan nereye`}
        value={to}
        options={options}
        allowEmpty
        onChange={setTo}
      />
      <button
        type="submit"
        className="btn-premium inline-flex items-center justify-center bg-accent px-6 py-3 text-sm font-bold uppercase tracking-wide text-navy hover:bg-accent-hover"
      >
        Teklif Al
        <span className="btn-arrow ml-1" aria-hidden="true">
          →
        </span>
      </button>
      {error ? <p className="text-sm text-red-600 sm:col-span-2">{error}</p> : null}
    </form>
  );
}