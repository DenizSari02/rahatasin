import { company } from "@/lib/company";
import { Section } from "@/components/ui/Section";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kullanım Koşulları",
  description: `${company.companyName} web sitesi kullanım koşulları.`,
  alternates: { canonical: "/kullanim-kosullari" },
};

export default function TermsPage() {
  return (
    <Section>
      <article className="mx-auto max-w-3xl space-y-4 text-sm leading-7 text-muted">
        <h1 className="text-3xl font-bold text-navy">Kullanım koşulları</h1>
        <p>
          Bu site, {company.companyName} tarafından ticari yük talebi toplamak ve ilgili yetkili işletmeye yönlendirmek
          için sunulur. {company.companyName} taşıma hizmeti vermez; taşıma organizatörü değildir.
        </p>
        <p>
          Rota sayfalarındaki mesafe, süre ve güzergâh bilgileri yaklaşıktır; rota ve trafik koşullarına göre
          değişebilir. Sitedeki içerik teklif veya taşıma sözleşmesi anlamına gelmez. Kesin fiyat ve teslim taahhüdü
          ancak yazılı teyit ile oluşur.
        </p>
        <p>
          Formu göndererek verdiğiniz bilgilerin doğru olduğunu ve sizinle iletişim kurulmasına izin verdiğinizi
          kabul etmiş olursunuz. Siteyi kötüye kullanmak, otomatik istek göndermek veya yanıltıcı veri girmek yasaktır.
        </p>
        <p>
          İçerik izinsiz kopyalanamaz. Koşullar güncellenebilir; güncel metin bu sayfada yayınlanır.
        </p>
      </article>
    </Section>
  );
}
