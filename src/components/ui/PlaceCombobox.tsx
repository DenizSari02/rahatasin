"use client";

import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { LocationOption } from "@/lib/constants";
import {
  getPlace,
  placeKindLabel,
  placeLabel,
  placeSecondary,
  searchPlaces,
  type Place,
  type PlaceKind,
} from "@/lib/places";

type Props = {
  id?: string;
  label: string;
  value: string;
  onChange: (id: string) => void;
  options: LocationOption[];
  placeholder?: string;
  allowEmpty?: boolean;
  emptyLabel?: string;
  required?: boolean;
  kinds?: PlaceKind[];
  provinceSlug?: string;
  tone?: "light" | "dark";
  defaultOpen?: boolean;
};

export function PlaceCombobox({
  id,
  label,
  value,
  onChange,
  options,
  placeholder = "İl veya ilçe ara",
  allowEmpty = false,
  emptyLabel = "Seçin",
  required = false,
  kinds,
  provinceSlug,
  tone = "light",
  defaultOpen = false,
}: Props) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const listId = `${inputId}-list`;
  const selected = value ? getPlace(value) : undefined;
  const [open, setOpen] = useState(defaultOpen);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [mounted, setMounted] = useState(false);
  const [coords, setCoords] = useState({ top: 0, left: 0, width: 280, maxHeight: 320 });
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const allowed = useMemo(() => new Set(options.map((item) => item.id || item.slug)), [options]);

  const results = useMemo(() => {
    const raw = searchPlaces(query, {
      limit: provinceSlug ? 80 : 24,
      kinds,
      provinceSlug,
    }).filter((place) => allowed.has(place.id));
    return raw;
  }, [allowed, kinds, provinceSlug, query]);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open) {
      setQuery("");
      setActive(0);
    }
  }, [open]);

  useLayoutEffect(() => {
    if (!open || !inputRef.current) return;
    function placeList() {
      const node = inputRef.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const mobile = window.innerWidth < 768;
      if (mobile) {
        setCoords({ top: 0, left: 0, width: window.innerWidth, maxHeight: Math.round(window.innerHeight * 0.78) });
        return;
      }
      const maxHeight = 320;
      const spaceBelow = window.innerHeight - rect.bottom - 12;
      const openUp = spaceBelow < 180 && rect.top > spaceBelow;
      setCoords({
        top: openUp ? Math.max(8, rect.top - maxHeight - 8) : rect.bottom + 8,
        left: Math.min(rect.left, window.innerWidth - rect.width - 8),
        width: rect.width,
        maxHeight: Math.min(maxHeight, openUp ? rect.top - 16 : spaceBelow),
      });
    }
    placeList();
    window.addEventListener("resize", placeList);
    window.addEventListener("scroll", placeList, true);
    return () => {
      window.removeEventListener("resize", placeList);
      window.removeEventListener("scroll", placeList, true);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function onDoc(event: MouseEvent) {
      const target = event.target as Node;
      if (rootRef.current?.contains(target) || listRef.current?.contains(target)) return;
      setOpen(false);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        inputRef.current?.focus();
      }
    }
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    if (window.innerWidth < 768) document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  function choose(place: Place | null) {
    onChange(place?.id ?? "");
    setOpen(false);
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (!open && (event.key === "ArrowDown" || event.key === "ArrowUp")) {
      event.preventDefault();
      setOpen(true);
      return;
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((index) => Math.min(index + 1, Math.max(results.length - 1, 0)));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((index) => Math.max(index - 1, 0));
    } else if (event.key === "Enter") {
      if (open && results[active]) {
        event.preventDefault();
        choose(results[active]);
      }
    }
  }

  const closedLabel = selected ? placeLabel(selected) : "";
  const labelClass =
    tone === "dark"
      ? "text-[11px] font-semibold uppercase tracking-[0.16em] text-white/55"
      : "text-[11px] font-semibold uppercase tracking-[0.16em] text-muted";
  const inputClass =
    tone === "dark"
      ? "min-h-12 w-full border-0 bg-transparent px-0 py-3 text-[1.05rem] font-medium text-white outline-none placeholder:text-white/40"
      : "min-h-12 w-full border-0 bg-transparent px-0 py-3 text-[1.05rem] font-medium text-navy outline-none placeholder:text-muted/70";

  const list = open && mounted
    ? createPortal(
        <>
          <button
            type="button"
            className="place-portal-backdrop"
            aria-label="Kapat"
            onClick={() => setOpen(false)}
          />
          <div
            ref={listRef}
            id={listId}
            role="listbox"
            className="place-portal-list"
            style={{
              top: coords.top,
              left: coords.left,
              width: coords.width,
              maxHeight: coords.maxHeight,
            }}
          >
            <div className="place-portal-mobile-head">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">{label}</p>
              <button type="button" className="text-sm font-medium text-navy" onClick={() => setOpen(false)}>
                Kapat
              </button>
            </div>
            {allowEmpty ? (
              <button
                type="button"
                role="option"
                aria-selected={!value}
                className="place-option"
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => choose(null)}
              >
                <span className="text-muted">{emptyLabel}</span>
              </button>
            ) : null}
            {results.length === 0 ? (
              <p className="px-4 py-4 text-sm text-muted">Sonuç bulunamadı.</p>
            ) : (
              results.map((place, index) => {
                const activeRow = index === active;
                return (
                  <button
                    key={place.id}
                    id={`${listId}-${place.id}`}
                    type="button"
                    role="option"
                    aria-selected={place.id === value}
                    className={`place-option ${activeRow ? "is-active" : ""}`}
                    onMouseEnter={() => setActive(index)}
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => choose(place)}
                  >
                    <span>
                      <span className="block text-[15px] font-semibold text-navy">{place.name}</span>
                      <span className="mt-0.5 block text-xs text-muted">{placeSecondary(place)}</span>
                    </span>
                    <span className="shrink-0 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
                      {placeKindLabel(place)}
                    </span>
                  </button>
                );
              })
            )}
          </div>
        </>,
        document.body,
      )
    : null;

  return (
    <div ref={rootRef} className="place-combobox relative z-20 min-w-0">
      {label ? (
        <label htmlFor={inputId} className={labelClass}>
          {label}
        </label>
      ) : null}
      <input
        ref={inputRef}
        id={inputId}
        role="combobox"
        aria-expanded={open}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={open && results[active] ? `${listId}-${results[active].id}` : undefined}
        autoComplete="off"
        required={required && !value}
        value={open ? query : closedLabel}
        placeholder={placeholder}
        onFocus={() => {
          setOpen(true);
          setQuery("");
        }}
        onChange={(event) => {
          setQuery(event.target.value);
          setOpen(true);
          setActive(0);
        }}
        onKeyDown={onKeyDown}
        className={inputClass}
      />
      {list}
    </div>
  );
}
