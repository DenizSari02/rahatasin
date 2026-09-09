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
    heroBadge: same ? "Şehir içi ticari yük talebi" : "Rotanıza özel talep",
    heroLead: same
      ? `${fromName} içinde ticari yük, paletli ürün ve ekipman talebinizi paylaşın; ilgili yetkili işletmeye yönlendirilir.`
      : `${fromName} çıkışlı ${toName} varışlı ticari yük talebinizi paylaşın. Komple, parsiyel veya paletli gönderi bilgisi yeterlidir.`,
    heroCta: "Ücretsiz Teklif Al",
    whatsappCta: "WhatsApp’tan Sor",
    offerTitle: same ? `${fromName} Nakliyat Teklifi` : `${fromName} ${toName} Nakliyat Teklifi`,
    offerText:
      "Yükünüzün türünü, yaklaşık miktarını ve yükleme tarihini iletin. Talebiniz ilgili yetkili işletmeye yönlendirilir.",
    offerCta: "Ücretsiz Teklif Al",
    returnTitle: `${pair} Dönüş Seferi Sorun`,
    returnText:
      "Rotanıza uygun dönüş seferi bulunması halinde farklı taşıma seçenekleri oluşabilir. Güncel durum yük, tarih ve yöne göre değişir; kesin indirim garantisi verilmez.",
    returnCta: "Dönüş Seferi Sorun",
    formTitle: same ? `${fromName} İçi Nakliyat Teklifi` : `${fromName} ${toName} Nakliyat Teklifi`,
    formLead: "Yük ve rota bilgilerinizi paylaşın; talebiniz ilgili yetkili işletmeye iletilir.",
    submitCta: "Ücretsiz Teklif Al",
    priceSectionCta: "Rotanıza Özel Teklif Al",
    bottomTitle: same ? `${fromName} içinde yük talebinizi iletin` : `${fromName} → ${toName} yük talebinizi iletin`,
    bottomLead: "Yük türünü, tarihi ve taşıma detaylarını iletin. RahaTaşı taşıma yapmaz; talebi yetkili işletmeye yönlendirir.",
    trustChips: ["Talep yönlendirme", "Komple ve parsiyel talep türleri", "Kamyon ve kamyonet bilgisi", "Rotaya özel talep"],
  };
}

export const homeMarketing = {
  heroBadge: "Ticari yük talep platformu",
  heroCta: "Ücretsiz Teklif Al",
  whatsappCta: "WhatsApp’tan Sor",
  formTitle: "Ticari Yük Talebi Oluşturun",
  formLead: "Nereden nereye gideceğini ve yük detaylarını paylaşın. Talebiniz ilgili yetkili işletmeye yönlendirilir.",
  bandTitle: "Ticari yük talebinizi iletin",
  bandText:
    "Şehir içi ve şehirler arası ticari yük, paletli ürün ve ekipman için talep bırakın. RahaTaşı taşıma yapmaz; ilgili yetkili işletmeye yönlendirir.",
  bandCta: "Ücretsiz Teklif Al",
} as const;
