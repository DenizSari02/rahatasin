"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="text-3xl font-bold text-navy">Bir şeyler ters gitti</h1>
      <p className="mt-3 text-sm text-muted">
        Sayfa yüklenirken bir hata oluştu. Tekrar deneyin veya ana sayfaya dönün.
      </p>
      <div className="mt-6 flex justify-center gap-3">
        <button
          type="button"
          onClick={reset}
          className="rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-navy"
        >
          Yeniden dene
        </button>
        <Link href="/" className="rounded-lg border border-navy/15 px-5 py-3 text-sm font-semibold text-navy">
          Ana sayfa
        </Link>
      </div>
    </div>
  );
}
