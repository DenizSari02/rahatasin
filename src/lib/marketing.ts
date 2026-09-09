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
    heroBadge: same ? "Şehir içi ticari nakliye" : "Rotanıza özel teklif",
    heroLead: same
      ? `${fromName} içinde ticari yük, paletli ürün ve ekipman için yük bilgilerinizi paylaşın, taşıma süreci için iletişime geçelim.`
      : `${fromName} çıkışlı ${toName} varışlı ticari yükleriniz için komple, parsiyel veya paletli gönderi bilgisi yeterlidir.`,
    heroCta: "Teklif Al",
    whatsappCta: "WhatsApp’tan Sor",
    offerTitle: same ? `${fromName} Nakliyat Teklifi` : `${fromName} ${toName} Nakliyat Teklifi`,
    offerText:
      "Yükünüzün türünü, yaklaşık miktarını ve yükleme tarihini iletin. Nakliye detayları için sizinle iletişime geçelim.",
    offerCta: "Teklif Al",
    returnTitle: `${pair} Dönüş Seferi Sorun`,
    returnText:
      "Rotanıza uygun dönüş seferi bulunması halinde farklı taşıma seçenekleri oluşabilir. Güncel durum yük, tarih ve yöne göre değişir; kesin indirim garantisi verilmez.",
    returnCta: "Dönüş Seferi Sorun",
    formTitle: same ? `${fromName} İçi Nakliyat Teklifi` : `${fromName} ${toName} Nakliyat Teklifi`,
    formLead: "Yük ve rota bilgilerinizi paylaşın; nakliye teklifi için sizinle iletişime geçelim.",
    submitCta: "Teklif Al",
    priceSectionCta: "Rotanıza Özel Teklif Al",
    bottomTitle: same ? `${fromName} içinde yükünüz için teklif alın` : `${fromName} → ${toName} yükünüz için teklif alın`,
    bottomLead: "Yük türünü, tarihi ve taşıma detaylarını iletin. Nakliye detayları için sizinle iletişime geçelim.",
    trustChips: ["Hızlı teklif süreci", "Komple ve parsiyel seçenekler", "Kamyon ve kamyonet", "Rotaya özel talep"],
  };
}

export const homeMarketing = {
  heroBadge: "Ticari nakliye platformu",
  heroCta: "Teklif Al",
  whatsappCta: "WhatsApp’tan Sor",
  formTitle: "Yükünüz İçin Talep Oluşturun",
  formLead: "Yükün nereden alınacağını, nereye gideceğini ve yük detaylarını paylaşın. Nakliye teklifi için sizinle iletişime geçelim.",
  bandTitle: "Nakliye Teklifi Alın",
  bandText:
    "Nereden nereye gidecek? Ne taşıyacaksınız? Yük bilgilerinizi gönderin, nakliye teklifi için sizinle iletişime geçelim.",
  bandCta: "Teklif Al",
} as const;
