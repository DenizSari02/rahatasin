export type RouteMarketing = {
  heroBadge: string;
  heroLead: string;
  heroCta: string;
  whatsappCta: string;
  offerTitle: string;
  offerText: string;
  offerCta: string;
  returnTitle: string;
  returnText: string;
  returnCta: string;
  formTitle: string;
  formLead: string;
  submitCta: string;
  priceSectionCta: string;
  bottomTitle: string;
  bottomLead: string;
  trustChips: string[];
};

export function buildRouteMarketing(fromName: string, toName: string): RouteMarketing {
  const pair = `${fromName} → ${toName}`;
  const same = fromName === toName;

  return {
    heroBadge: same ? "Şehir içi taşınma" : "Rotanıza özel teklif",
    heroLead: same
      ? `${fromName} içinde evden eve nakliyat, parça eşya ve öğrenci eşyası taşıma talepleriniz için ihtiyacınıza uygun araç seçeneklerini görün.`
      : `${fromName} çıkışlı ${toName} varışlı evden eve nakliyat ve parça eşya taşıma için ihtiyacınıza uygun seçenekleri görün.`,
    heroCta: "Fiyat Teklifi Al",
    whatsappCta: "WhatsApp’tan Fiyat Sor",
    offerTitle: same ? `${fromName} Nakliyat Teklifi` : `${fromName} ${toName} Nakliyat Teklifi`,
    offerText:
      "Eşyanızın türünü, yaklaşık hacmini ve taşıma tarihini iletin. Evden eve veya parça eşya için size özel teklif oluşturalım.",
    offerCta: "Ücretsiz Teklif Al",
    returnTitle: `${pair} Dönüş Seferi Sorun`,
    returnText:
      "Rotanıza uygun dönüş seferi bulunması halinde farklı fiyat seçenekleri oluşabilir. Güncel durum eşya, tarih ve yöne göre değişir; kesin indirim garantisi verilmez.",
    returnCta: "Dönüş Seferi Sorun",
    formTitle: same ? `${fromName} İçi Nakliyat Fiyatınızı Öğrenin` : `${fromName} ${toName} Nakliyat Fiyatınızı Öğrenin`,
    formLead: "Eşya ve rota bilgilerinizi paylaşın, evden eve veya parça eşya taşıma seçeneklerini değerlendirelim.",
    submitCta: "Fiyat Teklifi İste",
    priceSectionCta: "Rotanıza Özel Fiyat Al",
    bottomTitle: same ? `${fromName} içinde eşyanızı taşıtın` : `${fromName} → ${toName} eşyanız için fiyat alın`,
    bottomLead: "Eşya türünü, tarihi ve taşıma detaylarını iletin. İhtiyacınıza uygun araç seçeneklerini değerlendirelim.",
    trustChips: ["Teklif süreci net", "Evden eve ve parça eşya", "Kamyon ve kamyonet", "Rotaya özel değerlendirme"],
  };
}

export const homeMarketing = {
  heroBadge: "Ücretsiz fiyat teklifi",
  heroCta: "Size Özel Fiyat Al",
  whatsappCta: "WhatsApp’tan Fiyat Sor",
  formTitle: "Nakliye Fiyatınızı Öğrenin",
    formLead: "Nereden nereye taşınacağınızı, ev tipi ve kat bilginizi bırakın; evden eve veya parça eşya için teklif alın.",
  bandTitle: "Evinizi veya eşyalarınızı taşımak için fiyat alın",
  bandText:
    "Şehir içi ve şehirler arası evden eve nakliyat, parça eşya ve öğrenci eşyası taşıma. İl veya ilçe seçin; teklifinizi iletin.",
  bandCta: "Hızlı Fiyat Al",
} as const;
