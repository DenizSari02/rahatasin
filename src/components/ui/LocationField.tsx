"use client";

import { useState } from "react";
import { PlaceCombobox } from "@/components/ui/PlaceCombobox";
import type { LocationOption } from "@/lib/constants";
import { getPlace } from "@/lib/places";

type Props = {
  label: string;
  value: string;
  onChange: (id: string) => void;
  options: LocationOption[];
  tone?: "light" | "dark";
  allowEmpty?: boolean;
};

export function LocationField({ label, value, onChange, options, tone = "light", allowEmpty = false }: Props) {
  const selected = value ? getPlace(value) : undefined;
  const provinceSlug = selected?.provinceSlug;
  const [districtMode, setDistrictMode] = useState(false);
  const [hint, setHint] = useState("");

  function openDistricts() {
    if (!provinceSlug) {
      setHint("Önce il seçin");
      return;
    }
    setHint("");
    setDistrictMode(true);
  }

  function handleChange(id: string) {
    setDistrictMode(false);
    setHint("");
    onChange(id);
  }

  const muted = tone === "dark" ? "text-white/55 hover:text-white" : "text-muted hover:text-navy";

  return (
    <div className="min-w-0">
      <PlaceCombobox
        key={districtMode ? `district-${provinceSlug}` : "all"}
        label={label}
        value={value}
        options={options}
        tone={tone}
        allowEmpty={allowEmpty}
        kinds={districtMode ? ["district"] : undefined}
        provinceSlug={districtMode ? provinceSlug : undefined}
        placeholder={districtMode ? "İlçe ara" : "İl veya ilçe ara"}
        defaultOpen={districtMode}
        onChange={handleChange}
      />
      <div className="mt-1 flex items-center justify-between gap-3">
        <button type="button" className={`text-xs font-semibold tracking-wide ${muted}`} onClick={openDistricts}>
          + İlçe seç
        </button>
        {selected?.kind === "district" ? (
          <button
            type="button"
            className={`text-xs ${muted}`}
            onClick={() => onChange(selected.provinceSlug)}
          >
            Yalnızca il
          </button>
        ) : null}
      </div>
      {hint ? <p className="mt-1 text-xs text-red-600">{hint}</p> : null}
      {districtMode && provinceSlug ? (
        <p className="mt-1 text-[11px] text-muted">
          {selected?.provinceName} ilçeleri listeleniyor.
        </p>
      ) : null}
    </div>
  );
}
