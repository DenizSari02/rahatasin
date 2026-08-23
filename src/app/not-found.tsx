import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Sayfa bulunamadı",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="text-3xl font-bold text-navy">Sayfa bulunamadı</h1>
      <p className="mt-3 text-sm text-muted">
        Bu adres yayında değil. Geçerli bir İzmir nakliyat rotasını ana sayfadan seçebilirsiniz.
      </p>
      <div className="mt-6 flex justify-center gap-3">
        <ButtonLink href="/" variant="primary">
          Ana sayfa
        </ButtonLink>
        <ButtonLink href="/teklif" variant="ghost">
          Teklif al
        </ButtonLink>
      </div>
    </div>
  );
}
