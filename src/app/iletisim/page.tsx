import { QuoteForm } from "@/components/quote/QuoteForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { Section } from "@/components/ui/Section";
import { TrackedCta } from "@/components/analytics/TrackedCta";
import {
  company,
  hasAddress,
  hasEmail,
  hasPhone,
  hasWhatsapp,
  hasWorkingHours,
  mailtoHref,
  phoneHref,
} from "@/lib/company";
import { contactJsonLd } from "@/lib/jsonld";
import { locationSelectOptions } from "@/lib/quote";
import { generalWhatsappMessage, whatsappUrl } from "@/lib/whatsapp";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "İletişim",
  description: `${company.companyName} iletişim ve ticari yük talep formu. Talepler ilgili yetkili işletmeye yönlendirilir.`,
  alternates: { canonical: "/iletisim" },
};

export default function ContactPage() {
  const options = locationSelectOptions();
  const phone = hasPhone() ? phoneHref() : "";
  const mail = hasEmail() ? mailtoHref() : "";
  const whatsapp = hasWhatsapp() ? whatsappUrl(generalWhatsappMessage()) : "";

  return (
    <Section>
      <JsonLd data={contactJsonLd()} />
      <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <h1 className="text-3xl font-bold text-navy">İletişim</h1>
          <p className="mt-3 text-sm leading-7 text-muted">
            {company.city} merkezli ticari yük talepleriniz için formu kullanabilirsiniz. Komple, parsiyel ve paletli
            yük taşıma talebi bırakabilirsiniz.
          </p>
          <ul className="mt-6 space-y-3 text-sm text-navy">
            <li>
              <span className="block text-xs uppercase tracking-wide text-muted">Firma</span>
              {company.companyName}
            </li>
            <li>
              <span className="block text-xs uppercase tracking-wide text-muted">Şehir</span>
              {company.city}
            </li>
            {hasAddress() ? (
              <li>
                <span className="block text-xs uppercase tracking-wide text-muted">Adres</span>
                {company.address}
              </li>
            ) : null}
            {phone ? (
              <li>
                <span className="block text-xs uppercase tracking-wide text-muted">Telefon</span>
                <TrackedCta href={phone} event="phone_click" className="font-medium">
                  {company.phone}
                </TrackedCta>
              </li>
            ) : null}
            {mail ? (
              <li>
                <span className="block text-xs uppercase tracking-wide text-muted">E-posta</span>
                <a href={mail} className="font-medium">
                  {company.email}
                </a>
              </li>
            ) : null}
            {whatsapp ? (
              <li>
                <span className="block text-xs uppercase tracking-wide text-muted">WhatsApp</span>
                <TrackedCta href={whatsapp} event="whatsapp_click" className="font-medium" external>
                  Mesaj gönder
                </TrackedCta>
              </li>
            ) : null}
            {hasWorkingHours() ? (
              <li>
                <span className="block text-xs uppercase tracking-wide text-muted">Çalışma saatleri</span>
                {company.workingHours}
              </li>
            ) : null}
          </ul>
          {!phone && !mail && !whatsapp ? (
            <p className="mt-6 text-sm text-muted">
              Telefon ve e-posta henüz yayınlanmadı. Talebinizi aşağıdaki formdan iletebilirsiniz.
            </p>
          ) : null}
        </div>
        <QuoteForm options={options} />
      </div>
    </Section>
  );
}
