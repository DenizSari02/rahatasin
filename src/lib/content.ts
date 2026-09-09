import { corridorLabel, routeDistanceKm } from "@/lib/distance";
import { izmirDistricts, type Location, type Region } from "@/lib/locations";
import type { RouteRecord } from "@/lib/routes";
import { aTo, den, formatHoursRange, formatKm, joinTr, variantIndex } from "@/lib/utils";

export type HaulBand = "short" | "medium" | "long";

export type FaqItem = {
  question: string;
  answer: string;
};

export type RouteContent = {
  h1: string;
  subtitle: string;
  heroLead: string;
  moodLabel: string;
  summary: string;
  distanceLabel: string;
  durationLabel: string;
  durationNote: string;
  highway: string;
  komple: string;
  parsiyel: string;
  vehicles: string;
  truckCopy: string;
  vanCopy: string;
  intercityCopy: string;
  vehicleOptions: { title: string; text: string }[];
  izmirLoading: string;
  loadingZones: { name: string; text: string }[];
  arrival: string;
  arrivalDistricts: string[];
  insightTitle: string;
  insightLead: string;
  insightPoints: { title: string; text: string }[];
  splitTitle: string;
  splitLead: string;
  splitCta: string;
  priceIntro: string;
  priceCta: string;
  formTitle: string;
  formLead: string;
  finalTitle: string;
  finalLead: string;
  priceFactors: { title: string; text: string }[];
  process: { title: string; text: string }[];
  faqs: FaqItem[];
  ctaNote: string;
  headings: {
    summary: string;
    service: string;
    price: string;
    vehicles: string;
    coverage: string;
    faq: string;
    return: string;
    knowledge: string;
  };
  showParsiyelBlock: boolean;
  parsiyelTitle: string;
  parsiyelLead: string;
  parsiyelPoints: { title: string; text: string }[];
};

export function haulBand(km: number): HaulBand {
  if (km < 200) return "short";
  if (km < 700) return "medium";
  return "long";
}

function originOf(route: RouteRecord): Location {
  return route.from;
}

function destOf(route: RouteRecord): Location {
  return route.to;
}

const regionTone: Record<Region, string> = {
  Ege: "Ege içi ticari sevkiyatlarda planlama genellikle daha kısa tutulur",
  Marmara: "Marmara teslimlerinde depo, sanayi sitesi ve ilçe adresi ayrı değerlendirilir",
  "İç Anadolu": "İç Anadolu tesliminde direkt veya aktarmalı seçenek konuşulur",
  Akdeniz: "Akdeniz hattında sezon ve sahil trafiği süreye etki edebilir",
  Karadeniz: "Karadeniz tesliminde sahil veya iç güzergâh tercihi mevsime göre değişir",
  "Doğu Anadolu": "Doğu Anadolu uzun hatlarında kış koşulları süreye eklenebilir",
  "Güneydoğu Anadolu": "Güneydoğu teslimlerinde şehir içi ve sanayi bölgesi adresleri ayrı planlanır",
};

function cargoHint(location: Location): string {
  return joinTr(location.cargoTypes.slice(0, 3)) || "ticari ürün";
}

function industryHint(location: Location): string {
  const areas = location.industrialAreas ?? [];
  return areas.length > 0 ? joinTr(areas.slice(0, 2)) : `${location.name} ticaret ve yükleme noktaları`;
}

function parsiyelScenario(origin: Location, dest: Location, haul: HaulBand): string {
  const haulNote =
    haul === "short"
      ? `${origin.name} çıkışında kısa mesafede parsiyel yük, durak sayısına göre aynı gün veya ertesi güne sarkabilir.`
      : haul === "medium"
        ? "Orta mesafede parsiyel kalkış sıklığı hacme ve güzergâha göre değişir."
        : "Uzun mesafede parsiyel yük aktarma içerebilir; net süre yükleme gününe bağlıdır.";
  return `Parsiyel yük, ${origin.name}–${dest.name} hattında tam araç gerektirmeyen ticari gönderilerde değerlendirilir. ${origin.name} tarafında ${cargoHint(origin)}; ${dest.name} tarafında ${cargoHint(dest)} sık konuşulur. ${haulNote}`;
}

function moodLabelFor(origin: Location, dest: Location, haul: HaulBand): string {
  if (origin.type === "district" || dest.type === "district") return `${origin.region}–${dest.region} ilçe ticari nakliyat`;
  if (haul === "long" || dest.region === "Doğu Anadolu") return "Şehirler arası ticari yük";
  if (dest.economy.includes("turizm") || origin.economy.includes("turizm")) return `${dest.region} ticari sevkiyat`;
  return `${origin.region}–${dest.region} ticari nakliyat`;
}

function heroLeadFor(fromName: string, toName: string, dest: Location, haul: HaulBand): string {
  if (dest.economy.includes("turizm") && haul !== "long") {
    return `${den(fromName)} ${aTo(toName)} ticari yük, paletli ürün ve işletme ekipmanı talebinizi iletin; ilgili yetkili işletmeye yönlendirilir.`;
  }
  if (haul === "long" || dest.region === "Doğu Anadolu") {
    return `${fromName}–${toName} şehirler arası ticari nakliyatta araç tipi ve teslim planı yükünüze göre netleşir.`;
  }
  return `${den(fromName)} ${aTo(toName)} ticari yük ve parsiyel nakliye talebinizi iletin; ilgili yetkili işletmeye yönlendirilir.`;
}

function headingsFor(
  route: RouteRecord,
  origin: Location,
  dest: Location,
): RouteContent["headings"] {
  const pair = `${route.from.name} ${route.to.name}`;
  const v = variantIndex(route.slug, 3);
  const service =
    v === 0 ? `${pair} Nakliyat Hizmetleri` : v === 1 ? "Komple ve parsiyel yük" : `${pair} Yük Taşıma Seçenekleri`;
  const vehicles = `${den(origin.name)} ${aTo(dest.name)} hangi araç uygun?`;
  const coverage = `${origin.name} çıkış ve ${dest.name} teslim bölgeleri`;
  const faq = v === 2 ? `${pair} Nakliyat Hakkında Sorular` : `${pair} Nakliyat SSS`;

  return {
    summary: v === 1 ? `${pair} rota bilgisi` : "Rota özeti",
    service,
    price: `${pair} Nakliyat Fiyatları`,
    vehicles,
    coverage,
    faq,
    return: `${origin.name} → ${dest.name} Dönüş Seferi`,
    knowledge: `${origin.name}–${dest.name} yük taşımasında bilmeniz gerekenler`,
  };
}

function insightPointsFor(
  origin: Location,
  dest: Location,
  km: number,
  highway: string,
  haul: HaulBand,
): { title: string; text: string }[] {
  const originDistricts = joinTr(origin.popularDistricts.slice(0, 3));
  const destDistricts = joinTr(dest.popularDistricts.slice(0, 4));
  return [
    {
      title: "Rota karakteri",
      text: `${highway}. Mesafe yaklaşık ${formatKm(km)}; tahmini süre yaklaşık ${formatHoursRange(km)} olup trafik ve mevsim koşullarına göre değişebilir. ${origin.region} çıkışı ${dest.region} varışına bağlanır.`,
    },
    {
      title: "Çıkış bölgeleri",
      text: `${origin.name} tarafında ${originDistricts} sık planlanır. ${industryHint(origin)} yükleme noktasına göre ayrı değerlendirilir.`,
    },
    {
      title: "Teslim bölgeleri",
      text: `${dest.name} tarafında ${destDistricts} sık planlanır. Depo rampası, sanayi sitesi veya mağaza teslimi araç tipini belirler.`,
    },
    {
      title: "Yük profili",
      text: `${origin.name}–${dest.name} hattında ${cargoHint(origin)} ile ${cargoHint(dest)} talepleri alınır. ${haul === "long" ? "Uzun hatta komple yükte durak azaltmak süre sapmasını sınırlar." : "Hacim tam araç dolduruyorsa komple; daha küçük ticari gönderilerde parsiyel konuşulur."}`,
    },
  ];
}

function loadingDistrictsFor(destination: Location) {
  const regionMap: Record<Region, string[]> = {
    Marmara: ["cigli", "menemen", "aliaga", "karsiyaka"],
    "İç Anadolu": ["bornova", "kemalpasa", "bayrakli"],
    Akdeniz: ["gaziemir", "torbali", "menderes"],
    Ege: ["gaziemir", "menderes", "bornova", "konak"],
    Karadeniz: ["cigli", "bornova", "kemalpasa"],
    "Doğu Anadolu": ["kemalpasa", "bornova", "gaziemir"],
    "Güneydoğu Anadolu": ["kemalpasa", "gaziemir", "bornova"],
  };
  const preferred = regionMap[destination.region];
  return izmirDistricts.filter((item) => preferred.includes(item.slug)).slice(0, 4);
}

function loadingZonesFor(origin: Location, dest: Location): { name: string; text: string }[] {
  if (origin.slug === "izmir") {
    return loadingDistrictsFor(dest).map((item) => ({
      name: item.name,
      text: `${item.name} çıkışında depo, sanayi sitesi ve ticari adresler rampa, forklift ve park imkânına göre planlanır.`,
    }));
  }
  const notes = [
    `${origin.name} içinde rampa, forklift ve site girişi çıkış adresine göre değişir.`,
    `${origin.name} ilçelerinde komple ve parsiyel yükleme adrese göre planlanır.`,
    `Sanayi bölgesi, depo ve mağaza çıkışları araç tipini etkiler.`,
    `${dest.name} varış penceresi yükleme saatini etkiler.`,
  ];
  return origin.popularDistricts.slice(0, 4).map((name, index) => ({
    name,
    text: notes[index] ?? `${name} yüklemesi adrese göre planlanır.`,
  }));
}

export function buildRouteContent(route: RouteRecord): RouteContent {
  const origin = originOf(route);
  const dest = destOf(route);
  const km = routeDistanceKm(origin, dest);
  const haul = haulBand(km);
  const highway = corridorLabel(origin, dest);
  const destDistricts = joinTr(dest.popularDistricts.slice(0, 3));
  const originDistricts = joinTr(origin.popularDistricts.slice(0, 3));
  const loadingZones = loadingZonesFor(origin, dest);
  const loadingNames = joinTr(loadingZones.map((item) => item.name));
  const showParsiyel = true;
  const headings = headingsFor(route, origin, dest);

  const h1 = `${route.from.name} ${route.to.name} Nakliyat`;
  const heroLead = heroLeadFor(route.from.name, route.to.name, dest, haul);
  const moodLabel = moodLabelFor(origin, dest, haul);
  const subtitle = heroLead;

  const summary = [
    `${origin.name} çıkışlı ${dest.name} hattında mesafe yaklaşık ${formatKm(km)} alınır; tahmini yol süresi yaklaşık ${formatHoursRange(km)} olup rota ve trafik koşullarına göre değişebilir.`,
    `${origin.name} içinde ${originDistricts} başta olmak üzere ticari yük taşıma, ${cargoHint(origin)} ve paletli sevkiyat talepleri planlanır.`,
    `Yükleme ${origin.name} içinde ${originDistricts} noktalarından, teslim ${dest.name} içinde ${destDistricts} bölgelerine göre çıkar.`,
    `${regionTone[origin.region]}. Kalkış güzergâhı: ${highway}.`,
  ].join(" ");

  const komple = `Komple yük taşıma, ${origin.name} çıkışında işletme yükünün uygun araçla tek sevkiyat olarak planlanmasıdır. ${dest.name} yönünde paletli ürün, ticari mal veya ekipman taşınmasında tercih edilir. ${haul === "long" ? "Uzun hatta durak azaltmak süre sapmasını sınırlar; kesin varış yükleme saatine bağlıdır." : haul === "short" ? "Kısa mesafede aynı gün teslim talep edilebilir; bu bir garanti değil, yükleme saati ve trafiğe bağlıdır." : "Orta mesafede sabah yükleme ile ertesi gün teslim konuşulabilir."}`;

  const parsiyel = parsiyelScenario(origin, dest, haul);

  const vehicles = `${origin.name}–${dest.name} arasında kamyonet ve kamyon konuşulur. ${km < 250 ? "Kısa/orta hatta paletli ürün, koli ve dar sokak tesliminde kamyonet yeterli olabilir." : km < 800 ? "Komple yükte kamyon; daha küçük ticari gönderilerde kamyonet değerlendirilir." : "Uzun hatta komple ticari yükte kamyon öne çıkar."} Depo ve dar sokak tesliminde kamyonet aktarması gerekebilir. Kesin seçim hacme ve teslim adresine göre yapılır.`;

  const vehicleOptions = [
    {
      title: "Kamyonet",
      text:
        km < 300
          ? `${dest.popularDistricts[0] ?? dest.name} içi koli, paletli ürün ve dar sokak tesliminde kullanılır.`
          : `${dest.name} şehir içi tesliminde kamyon sonrası aktarma aracı olarak düşünülür.`,
    },
    {
      title: "Kamyon",
      text: `${origin.name} çıkışlı komple yük ve yüksek hacimli ticari mal için standart seçenektir. ${highway.split("/")[0]?.trim() ?? "Kara güzergâhı"} üzerinden planlanır.`,
    },
    {
      title: "Şehir içi / ilçe",
      text: `${origin.name} ve ${dest.name} içinde depo, sanayi sitesi ve ticari adresler ayrı planlanır.`,
    },
  ];

  const izmirLoading = `${origin.name} yüklemesinde sık kullanılan noktalar: ${loadingNames}. İlçe seçimi çıkış adresinize göre değişir. ${dest.name} tesliminde depo, sanayi veya mağaza adresi ayrı değerlendirilir.`;

  const arrival = [
    `${dest.name} teslimatında depo, sanayi sitesi ve ticari adresler ayrı planlanır.`,
    `Öne çıkan bölgeler: ${destDistricts}.`,
    dest.type === "district" && dest.parentSlug
      ? `${dest.name}, ${dest.region} içinde aranan bir durak noktasıdır; ilçe içi teslim saatleri mevsime göre değişebilir.`
      : `${dest.name} ${dest.region} bölgesinde ticari yük ve parsiyel teslimler ilçe adresine göre çıkar.`,
  ].join(" ");

  const priceFactors = [
    {
      title: "Mesafe",
      text: `Hesap yaklaşık ${formatKm(km)} üzerinden başlar. ${haul === "long" ? "Uzun hatta gidiş-dönüş sefer bulunursa birim maliyet düşebilir." : "Kısa hatta durak sayısı fiyatı daha çok etkiler."}`,
    },
    {
      title: "Yük hacmi",
      text: "Komple, parsiyel veya palet sayısı aracı ve süreyi belirler. Net rakam yük listesi veya yaklaşık hacim ile netleşir.",
    },
    {
      title: "Yükleme şekli",
      text: "Rampa, forklift veya manuel yükleme süresi teklifi etkiler.",
    },
    {
      title: "Araç tipi",
      text: "Kamyonet, kamyon ve tır birim fiyatı farklıdır. Dar sokak teslimi aktarma gerektirebilir.",
    },
    {
      title: "Taşıma şekli",
      text: `Komple yük bu hatta seferi birlikte planlar; parsiyel ${origin.name}–${dest.name} yönünde daha küçük ticari gönderilerde kullanılır.`,
    },
    {
      title: "Tarih",
      text: dest.economy.includes("turizm") || origin.economy.includes("turizm")
        ? `${dest.name} sezonunda talep ve sahil trafiği artabilir; kesin fiyat tarihe göre çıkar.`
        : dest.region === "Doğu Anadolu" || origin.region === "Doğu Anadolu"
          ? "Kış koşulları süreyi uzatabilir; bu durum tarifeye yansıyabilir."
          : "Yükleme günü, randevulu teslim ve beklenen bekleme süresi teklife eklenir.",
    },
    {
      title: "Yükleme",
      text: `${origin.name} içinde ${loadingNames} çıkışları adrese göre değişir. Rampa ve forklift ihtiyacı süreyi etkiler.`,
    },
    {
      title: "Teslim",
      text: `${dest.popularDistricts[0] ?? dest.name} şehir içi teslimi, sanayi bölgesi teslimine göre daha uzun sürebilir.`,
    },
  ];

  const process = [
    {
      title: "1. Talep",
      text: `${origin.name} çıkış adresi, ${dest.name} teslim noktası, yük miktarı ve tarih alınır.`,
    },
    {
      title: "2. Çıkış bölgesi",
      text: `${loadingNames} içinden çıkışa en uygun nokta ve araç tipi seçilir.`,
    },
    {
      title: "3. Taşıma süreci",
      text: `Yaklaşık güzergâh ${highway}. Süre tahmini yaklaşık ${formatHoursRange(km)}, trafik koşullarına göre değişir.`,
    },
    {
      title: "4. Teslim",
      text: `${dest.name} / ${dest.popularDistricts[0]} noktasında teslim ile kapanır.`,
    },
  ];

  const faqs: FaqItem[] = [
    {
      question: `${route.from.name} ${route.to.name} nakliyat fiyatı nasıl hesaplanır?`,
      answer: `Fiyat; yaklaşık ${formatKm(km)} mesafe, yük hacmi, araç tipi, komple veya parsiyel tercih ile yükleme/teslim noktasına göre çıkar. Sabit tarife yayınlanmaz.`,
    },
    {
      question: `${den(route.from.name)} ${aTo(route.to.name)} nakliye kaç saat sürer?`,
      answer: `Tahmini yol süresi yaklaşık ${formatHoursRange(km)}’dir; rota ve trafik koşullarına göre değişebilir. ${haul === "short" ? "Kısa mesafede aynı gün varış talep edilebilir, yükleme saatine bağlıdır." : haul === "medium" ? "Orta mesafede ertesi gün teslim konuşulabilir." : "Uzun hatta dinlenme süreleri eklenebilir."}`,
    },
    {
      question: `${den(route.from.name)} ${aTo(route.to.name)} parsiyel yük taşınır mı?`,
      answer: `Parsiyel yük, tam araç doldurmayan ticari gönderiler için ${dest.name} tesliminde değerlendirilebilir. Hacim yüksekse komple plan daha düzenli olabilir. Uygunluk yük ölçüsüne bağlıdır.`,
    },
    {
      question: "Hangi araç tipi gerekir?",
      answer: `${route.from.name}–${route.to.name} yük taşımada kamyonet ve kamyon değerlendirilir. ${km < 300 ? "Kısa/orta hatta kamyonet paletli ürün ve dar sokak tesliminde sık kullanılır." : "Uzun hatta komple yük için kamyon öne çıkar."} Seçim hacme ve teslim adresine bağlıdır.`,
    },
    {
      question: "Kamyonet ile yük gönderilebilir mi?",
      answer:
        km < 300
          ? `${dest.popularDistricts[0] ?? dest.name} içi dar sokak, koli ve paletli üründe kamyonet kullanılabilir. Hacim artınca kamyon konuşulur.`
          : `Uzun mesafede asıl hat genellikle kamyondur. Kamyonet, ${dest.name} şehir içi son kilometre için aktarma aracı olarak düşünülebilir.`,
    },
    {
      question: "Dönüş seferi nasıl bulunur?",
      answer: `Rotanıza uygun dönüş seferi bulunması halinde farklı taşıma seçenekleri oluşabilir. Güncel durum yük, tarih ve yöne göre değişir; kesin boş araç garantisi verilmez.`,
    },
    {
      question: `${dest.name} hangi bölgelere teslim yapılır?`,
      answer: `Sık planlanan noktalar ${destDistricts} dahil olmak üzere adrese göre çıkar. Depo teslimi ile sanayi sitesi teslimi aynı süreyi tutmayabilir.`,
    },
  ];

  const truckCopy = `Komple ve yüksek hacimli ticari yükte kamyon öne çıkar. ${highway.split("/")[0]?.trim() ?? "Kara güzergâhı"} üzerinden ${origin.name}–${dest.name} planlanır.`;
  const vanCopy =
    km < 300
      ? `${dest.popularDistricts[0] ?? dest.name} içi paletli ürün, koli ve dar sokak tesliminde kamyonet kullanılır.`
      : `${dest.name} şehir içi tesliminde kamyon sonrası aktarma aracı olarak kamyonet düşünülür.`;
  const intercityCopy = `${origin.name} ${dest.name} şehirler arası ticari nakliyatta parsiyel yük de değerlendirilir. ${regionTone[origin.region]}. ${regionTone[dest.region]}.`;

  const splitTitle = `${den(origin.name)} ${aTo(dest.name)} ticari yük taşıma`;
  const splitLead = `Yükleme ${origin.name} (${originDistricts}) tarafında başlar; ${dest.name} tesliminde ${destDistricts} sık planlanır.`;

  return {
    h1,
    subtitle,
    heroLead,
    moodLabel,
    summary,
    distanceLabel: `yaklaşık ${formatKm(km)}`,
    durationLabel: `yaklaşık ${formatHoursRange(km)}`,
    durationNote: "Rota ve trafik koşullarına göre değişebilir.",
    highway,
    komple,
    parsiyel,
    vehicles,
    truckCopy,
    vanCopy,
    intercityCopy,
    vehicleOptions,
    izmirLoading,
    loadingZones,
    arrival,
    arrivalDistricts: dest.popularDistricts,
    insightTitle: `${origin.name}–${dest.name} yük taşımasında bilmeniz gerekenler`,
    insightLead: `${dest.name} varışında komple ve parsiyel teslim planı ${destDistricts} üzerinden çıkar.`,
    insightPoints: insightPointsFor(origin, dest, km, highway, haul),
    splitTitle,
    splitLead,
    splitCta: "Ücretsiz Teklif Al",
    priceIntro: `Bu sayfada kesin veya sabit bir tarife yayınlanmaz. ${route.from.name} ${route.to.name} nakliyat fiyatları aşağıdaki unsurlara göre çıkar.`,
    priceCta: "Rotanıza Özel Teklif Al",
    formTitle: `${route.from.name} ${route.to.name} Nakliyat Teklifinizi Alın`,
    formLead: "Yük türü, miktar ve yükleme tarihinizi paylaşın; talebiniz ilgili yetkili işletmeye iletilir.",
    finalTitle: `${route.from.name} → ${route.to.name} yükünüz için teklif alın`,
    finalLead:
      "Yükünüzün türünü, tarihini ve taşıma detaylarını iletin. Talebiniz ilgili yetkili işletmeye yönlendirilir.",
    priceFactors,
    process,
    faqs,
    ctaNote: `${route.from.name} → ${route.to.name} rotanıza özel teklif için yük bilgisi yeterlidir. WhatsApp üzerinden de sorabilirsiniz.`,
    headings,
    showParsiyelBlock: showParsiyel,
    parsiyelTitle: `${route.from.name} ${route.to.name} Parsiyel Yük Taşıma`,
    parsiyelLead: `Parsiyel yük, tam araç gerektirmeyen ticari gönderilerin taşınmasıdır. ${route.from.name}–${route.to.name} hattında paletli ürün ve koli de bu kapsamda değerlendirilebilir.`,
    parsiyelPoints: [
      {
        title: "Parsiyel yük nedir?",
        text: "Tam araç doldurmayan palet, koli veya ekipman ölçeğinde ticari yükün taşınmasıdır. Süre yükleme ve teslim adresine bağlı değişir.",
      },
      {
        title: "Ne zaman mantıklı olabilir?",
        text: "Birkaç palet, koli gönderisi veya komple yükten küçük hacimlerde bakılır.",
      },
      {
        title: "Komple yük farkı",
        text: "Komple yük seferi birlikte planlar. Parsiyelde hacim daha küçüktür; net varış yükleme gününe bağlıdır.",
      },
      {
        title: "Fiyat nasıl oluşur?",
        text: "Hacim, yükleme şekli, durak ve tarih birlikte değerlendirilir. Parsiyel için de sabit tarife yayınlanmaz.",
      },
    ],
  };
}

export const homeFaqs: FaqItem[] = [
  {
    question: "RahaTaşı taşıma yapıyor mu?",
    answer:
      "Hayır. RahaTaşı ticari yük taleplerini toplayan ve ilgili yetkili işletmeye yönlendiren bir platformdur. Taşıma hizmeti vermez; taşıma organizatörü değildir.",
  },
  {
    question: "Nakliye fiyatı nasıl belirlenir?",
    answer:
      "Fiyat; rota, yük türü, yaklaşık ağırlık/miktar, araç ihtiyacı, yükleme şekli ve tarihe göre çıkar. Bu sitede sabit tarife yayınlanmaz.",
  },
  {
    question: "Parsiyel yük nedir?",
    answer:
      "Parsiyel yük, tam araç gerektirmeyen ticari gönderiler içindir. Birkaç palet, koli veya daha küçük hacimli işletme yükünde değerlendirilir.",
  },
  {
    question: "Komple yük nedir?",
    answer:
      "Komple yük, işletme yükünün uygun araçla tek sevkiyat olarak planlanmasıdır. Hacim tam aracı doldurduğunda öne çıkar.",
  },
  {
    question: "Yüküm için hangi araç gerekir?",
    answer:
      "Araç tipi hacme, ağırlığa ve teslim adresine göre yetkili işletme tarafından değerlendirilir. Formda tercihinizi belirtebilir veya boş bırakabilirsiniz; seçimi RahaTaşı yapmaz.",
  },
  {
    question: "Paletli yük taşıması yapılabilir mi?",
    answer:
      "Paletli ticari ürün ve malzeme talepleri alınır. Palet sayısı, ölçü ve yükleme şekli (rampa/forklift) teklifi etkiler.",
  },
  {
    question: "Şehirler arası yük için nasıl teklif alabilirim?",
    answer:
      "Formdan il/ilçe, yük türü ve tarih bilgisi bırakın. Talebiniz ilgili yetkili işletmeye yönlendirilir. WhatsApp üzerinden de aynı bilgileri iletebilirsiniz.",
  },
  {
    question: "Yük ağırlığını bilmiyorsam ne yapmalıyım?",
    answer:
      "Yaklaşık palet, koli veya adet bilgisi yeterlidir. Kesin kilo yoksa tahmini aralık yazın; yetkili işletme buna göre değerlendirir.",
  },
  {
    question: "Tek seferlik yük için teklif alabilir miyim?",
    answer:
      "Evet. Tek seferlik ticari sevkiyatlar ve düzenli gönderiler için talep oluşturulabilir.",
  },
  {
    question: "Düzenli sevkiyatlar için talep oluşturabilir miyim?",
    answer:
      "Evet. Açıklama alanına sıklığı belirtin. Her hat için ayrı sabit tarife vaadi yoktur; yetkili işletme ihtiyacı değerlendirir.",
  },
];
