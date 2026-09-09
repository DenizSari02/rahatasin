import { company } from "@/lib/company";
import { Section } from "@/components/ui/Section";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gizlilik Politikası",
  description: `${company.companyName} gizlilik politikası.`,
  alternates: { canonical: "/gizlilik-politikasi" },
};

export default function PrivacyPage() {
  return (
    <Section>
      <article className="mx-auto max-w-3xl space-y-4 text-sm leading-7 text-muted">
        <h1 className="text-3xl font-bold text-navy">Gizlilik politikası</h1>
        <p>
          {company.companyName}, teklif formu üzerinden ilettiğiniz ad, telefon, rota ve yük bilgilerini ticari yük
          talebinizin alınması ve ilgili hizmet sağlayıcılarla iletişim kurulabilmesi için işler.
        </p>
        <p>
          Form kayıtları veritabanında tutulmaz; sunucu günlüğüne maskelenmiş şekilde yazılabilir ve tanımlı bir
          webhook varsa iletilebilir. Google Analytics veya Google Ads etiketleri yalnızca ilgili ortam değişkenleri
          tanımlandığında çalışır.
        </p>
        <p>
          Yasal zorunluluk olmadıkça verileriniz üçüncü kişilere pazarlama amacıyla satılmaz. WhatsApp’a yönlendirme
          sizin tıklamanızla gerçekleşir ve WhatsApp’ın kendi gizlilik kurallarına tabidir.
        </p>
        <p>
          Taleplerinizi silmek veya düzeltmek için iletişim kanallarından bize yazabilirsiniz. Bu metin genel
          bilgilendirme amaçlıdır; resmi KVKK aydınlatma metni ayrıca hazırlanmalıdır.
        </p>
      </article>
    </Section>
  );
}
