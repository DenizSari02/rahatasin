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
  Ege: "Ege içi taşınmalarda planlama genellikle daha kısa tutulur",
  Marmara: "Marmara teslimlerinde site, apartman ve ilçe adresi ayrı değerlendirilir",
  "İç Anadolu": "İç Anadolu tesliminde direkt veya aktarmalı seçenek konuşulur",
  Akdeniz: "Akdeniz hattında sezon ve sahil trafiği süreye etki edebilir",
  Karadeniz: "Karadeniz tesliminde sahil veya iç güzergâh tercihi mevsime göre değişir",
  "Doğu Anadolu": "Doğu Anadolu uzun hatlarında kış koşulları süreye eklenebilir",
  "Güneydoğu Anadolu": "Güneydoğu teslimlerinde şehir içi ve ilçe adresleri ayrı planlanır",
};

function parsiyelScenario(origin: Location, dest: Location, haul: HaulBand): string {
  const haulNote =
    haul === "short"
      ? `${origin.name} çıkışında kısa mesafede parça eşya, durak sayısına göre aynı gün veya ertesi güne sarkabilir.`
      : haul === "medium"
        ? "Orta mesafede parça eşya kalkış sıklığı hacme ve güzergâha göre değişir."
        : "Uzun mesafede parça eşya aktarma içerebilir; net süre yükleme gününe bağlıdır.";
  return `Parça eşya ve öğrenci eşyası, ${origin.name}–${dest.name} hattında tüm evi doldurmayan gönderilerde değerlendirilir. ${haulNote}`;
}

function moodLabelFor(origin: Location, dest: Location, haul: HaulBand): string {
  if (origin.type === "district" || dest.type === "district") return `${origin.region}–${dest.region} ilçe taşınma`;
  if (haul === "long" || dest.region === "Doğu Anadolu") return "Şehirler arası evden eve";
  if (dest.economy.includes("turizm") || origin.economy.includes("turizm")) return `${dest.region} sezon taşınma`;
  return `${origin.region}–${dest.region} evden eve nakliyat`;
}

function heroLeadFor(fromName: string, toName: string, dest: Location, haul: HaulBand): string {
  if (dest.economy.includes("turizm") && haul !== "long") {
    return `${den(fromName)} ${aTo(toName)} evden eve nakliyat, parça eşya ve yazlık eşya taşıma talepleriniz için ihtiyacınıza uygun seçenekleri görün.`;
  }
  if (haul === "long" || dest.region === "Doğu Anadolu") {
    return `${fromName}–${toName} şehirler arası evden eve nakliyatta araç tipi ve teslim planı eşyanıza göre netleşir.`;
  }
  return `${den(fromName)} ${aTo(toName)} evden eve nakliyat ve parça eşya taşıma için ihtiyacınıza uygun seçenekleri görün.`;
}

function headingsFor(
  route: RouteRecord,
  origin: Location,
  dest: Location,
): RouteContent["headings"] {
  const pair = `${route.from.name} ${route.to.name}`;
  const v = variantIndex(route.slug, 3);
  const service =
    v === 0
      ? `${pair} Evden Eve Nakliyat`
      : v === 1
        ? "Evden Eve ve Parça Eşya"
        : `${pair} Eşya Taşıma Seçenekleri`;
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
    knowledge: `${origin.name}–${dest.name} taşınmasında bilmeniz gerekenler`,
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
      text: `${origin.name} tarafında ${originDistricts} sık planlanır. Apartman, site ve müstakil ev adresleri ayrı değerlendirilir.`,
    },
    {
      title: "Teslim bölgeleri",
      text: `${dest.name} tarafında ${destDistricts} sık planlanır. Kat, asansör ve site girişi araç tipini belirler.`,
    },
    {
      title: "Eşya profili",
      text: `${origin.name}–${dest.name} hattında evden eve, parça eşya ve öğrenci eşyası talepleri alınır. ${haul === "long" ? "Uzun hatta tüm ev taşınmasında durak azaltmak süre sapmasını sınırlar." : "Hacim tüm evi dolduruyorsa evden eve; birkaç parça ise parça eşya konuşulur."}`,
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
      text: `${item.name} çıkışında apartman, site ve müstakil ev adresleri kat, asansör ve park imkânına göre planlanır.`,
    }));
  }
  const notes = [
    `${origin.name} içinde kat, asansör ve site girişi çıkış adresine göre değişir.`,
    `${origin.name} ilçelerinde evden eve ve parça eşya yüklemesi adrese göre planlanır.`,
    `Müstakil ev, apartman ve site çıkışları araç tipini etkiler.`,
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

  const h1 = `${route.from.name} ${route.to.name} Evden Eve Nakliyat`;
  const heroLead = heroLeadFor(route.from.name, route.to.name, dest, haul);
  const moodLabel = moodLabelFor(origin, dest, haul);
  const subtitle = heroLead;

  const summary = [
    `${origin.name} çıkışlı ${dest.name} hattında mesafe yaklaşık ${formatKm(km)} alınır; tahmini yol süresi yaklaşık ${formatHoursRange(km)} olup rota ve trafik koşullarına göre değişebilir.`,
    `${origin.name} içinde ${originDistricts} başta olmak üzere evden eve nakliyat, parça eşya ve öğrenci eşyası taşıma talepleri planlanır.`,
    `Yükleme ${origin.name} içinde ${originDistricts} noktalarından, teslim ${dest.name} içinde ${destDistricts} bölgelerine göre çıkar.`,
    `${regionTone[origin.region]}. Kalkış güzergâhı: ${highway}.`,
  ].join(" ");

  const komple = `Evden eve nakliyat, ${origin.name} çıkışında evinizin tamamının bu sefere planlanmasıdır. ${dest.name} yönünde oda oda eşya, mobilya ve kişisel eşya taşınmasında tercih edilir. ${haul === "long" ? "Uzun hatta durak azaltmak süre sapmasını sınırlar; kesin varış yükleme saatine bağlıdır." : haul === "short" ? "Kısa mesafede aynı gün teslim talep edilebilir; bu bir garanti değil, yükleme saati ve trafiğe bağlıdır." : "Orta mesafede sabah yükleme ile ertesi gün teslim konuşulabilir."}`;

  const parsiyel = parsiyelScenario(origin, dest, haul);

  const vehicles = `${origin.name}–${dest.name} arasında kamyonet ve kamyon konuşulur. ${km < 250 ? "Kısa/orta hatta parça eşya, öğrenci eşyası ve dar sokak tesliminde kamyonet yeterli olabilir." : km < 800 ? "Tüm ev taşınmasında kamyon; birkaç parça veya öğrenci eşyasında kamyonet değerlendirilir." : "Uzun hatta evden eve taşınmada kamyon öne çıkar."} Site ve dar sokak tesliminde kamyonet aktarması gerekebilir. Kesin seçim hacme ve teslim adresine göre yapılır.`;

  const vehicleOptions = [
    {
      title: "Kamyonet",
      text:
        km < 300
          ? `${dest.popularDistricts[0] ?? dest.name} içi parça eşya, öğrenci eşyası ve dar sokak tesliminde kullanılır.`
          : `${dest.name} şehir içi tesliminde kamyon sonrası aktarma aracı olarak düşünülür.`,
    },
    {
      title: "Kamyon",
      text: `${origin.name} çıkışlı evden eve ve yüksek hacimli eşya için standart seçenektir. ${highway.split("/")[0]?.trim() ?? "Kara güzergâhı"} üzerinden planlanır.`,
    },
    {
      title: "Şehir içi / ilçe",
      text: `${origin.name} ve ${dest.name} içinde apartman, site ve müstakil ev adresleri ayrı planlanır.`,
    },
  ];

  const izmirLoading = `${origin.name} yüklemesinde sık kullanılan noktalar: ${loadingNames}. İlçe seçimi çıkış adresinize göre değişir. ${dest.name} tesliminde apartman, site veya müstakil ev ayrı değerlendirilir.`;

  const arrival = [
    `${dest.name} teslimatında apartman, site ve müstakil ev adresleri ayrı planlanır.`,
    `Öne çıkan bölgeler: ${destDistricts}.`,
    dest.type === "district" && dest.parentSlug
      ? `${dest.name}, ${dest.region} içinde aranan bir durak noktasıdır; ilçe içi teslim saatleri mevsime göre değişebilir.`
      : `${dest.name} ${dest.region} bölgesinde evden eve ve parça eşya teslimleri ilçe adresine göre çıkar.`,
  ].join(" ");

  const priceFactors = [
    {
      title: "Mesafe",
      text: `Hesap yaklaşık ${formatKm(km)} üzerinden başlar. ${haul === "long" ? "Uzun hatta gidiş-dönüş sefer bulunursa birim maliyet düşebilir." : "Kısa hatta durak sayısı fiyatı daha çok etkiler."}`,
    },
    {
      title: "Eşya hacmi",
      text: "Tüm ev, birkaç oda veya parça eşya ayrımı aracı ve süreyi belirler. Net rakam eşya listesi veya yaklaşık m³ ile netleşir.",
    },
    {
      title: "Kat ve asansör",
      text: "Kat sayısı, asansör kullanımı ve site girişi yükleme süresini etkiler.",
    },
    {
      title: "Araç tipi",
      text: "Kamyonet ve kamyon birim fiyatı farklıdır. Dar sokak teslimi aktarma gerektirebilir.",
    },
    {
      title: "Taşıma şekli",
      text: `Evden eve sefer bu hatta evi birlikte planlar; parça eşya ${origin.name}–${dest.name} yönünde daha küçük gönderilerde kullanılır.`,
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
      text: `${origin.name} içinde ${loadingNames} çıkışları adrese göre değişir. Kat ve asansör ihtiyacı süreyi etkiler.`,
    },
    {
      title: "Teslim",
      text: `${dest.popularDistricts[0] ?? dest.name} şehir içi teslimi, müstakil ev teslimine göre daha uzun sürebilir.`,
    },
  ];

  const process = [
    {
      title: "1. Talep",
      text: `${origin.name} çıkış adresi, ${dest.name} teslim noktası, eşya hacmi ve tarih alınır.`,
    },
    {
      title: "2. Çıkış bölgesi",
      text: `${loadingNames} içinden çıkışa en uygun nokta ve araç tipi seçilir.`,
    },
    {
      title: "3. Taşınma süreci",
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
      answer: `Fiyat; yaklaşık ${formatKm(km)} mesafe, eşya hacmi, araç tipi, evden eve veya parça eşya tercihi ile yükleme/teslim noktasına göre çıkar. Sabit tarife yayınlanmaz.`,
    },
    {
      question: `${den(route.from.name)} ${aTo(route.to.name)} nakliye kaç saat sürer?`,
      answer: `Tahmini yol süresi yaklaşık ${formatHoursRange(km)}’dir; rota ve trafik koşullarına göre değişebilir. ${haul === "short" ? "Kısa mesafede aynı gün varış talep edilebilir, yükleme saatine bağlıdır." : haul === "medium" ? "Orta mesafede ertesi gün teslim konuşulabilir." : "Uzun hatta dinlenme süreleri eklenebilir."}`,
    },
    {
      question: `${den(route.from.name)} ${aTo(route.to.name)} parça eşya taşınır mı?`,
      answer: `Parça eşya ve öğrenci eşyası, birkaç parça veya oda ölçeğinde ${dest.name} teslimi için değerlendirilebilir. Tüm ev taşınıyorsa evden eve plan daha düzenli olabilir. Uygunluk eşya ölçüsüne bağlıdır.`,
    },
    {
      question: "Hangi araç tipi gerekir?",
      answer: `${route.from.name}–${route.to.name} eşya taşımada kamyonet ve kamyon değerlendirilir. ${km < 300 ? "Kısa/orta hatta kamyonet parça eşya ve dar sokak tesliminde sık kullanılır." : "Uzun hatta evden eve için kamyon öne çıkar."} Seçim hacme ve teslim adresine bağlıdır.`,
    },
    {
      question: "Kamyonet ile eşya gönderilebilir mi?",
      answer:
        km < 300
          ? `${dest.popularDistricts[0] ?? dest.name} içi dar sokak, parça eşya ve öğrenci eşyasında kamyonet kullanılabilir. Tüm ev hacmi artınca kamyon konuşulur.`
          : `Uzun mesafede asıl hat genellikle kamyondur. Kamyonet, ${dest.name} şehir içi son kilometre için aktarma aracı olarak düşünülebilir.`,
    },
    {
      question: "Dönüş seferi nasıl bulunur?",
      answer: `Rotanıza uygun dönüş seferi bulunması halinde farklı taşıma seçenekleri oluşabilir. Güncel durum eşya, tarih ve yöne göre değişir; kesin boş araç garantisi verilmez.`,
    },
    {
      question: `${dest.name} hangi bölgelere teslim yapılır?`,
      answer: `Sık planlanan noktalar ${destDistricts} dahil olmak üzere adrese göre çıkar. Site teslimi ile müstakil ev teslimi aynı süreyi tutmayabilir.`,
    },
  ];

  const truckCopy = `Evden eve ve yüksek hacimli eşyada kamyon öne çıkar. ${highway.split("/")[0]?.trim() ?? "Kara güzergâhı"} üzerinden ${origin.name}–${dest.name} planlanır.`;
  const vanCopy =
    km < 300
      ? `${dest.popularDistricts[0] ?? dest.name} içi parça eşya, öğrenci eşyası ve dar sokak tesliminde kamyonet kullanılır.`
      : `${dest.name} şehir içi tesliminde kamyon sonrası aktarma aracı olarak kamyonet düşünülür.`;
  const intercityCopy = `${origin.name} ${dest.name} şehirler arası evden eve nakliyatta parça eşya da değerlendirilir. ${regionTone[origin.region]} ${regionTone[dest.region]}.`;

  const splitTitle = `${den(origin.name)} ${aTo(dest.name)} evden eve nakliyat`;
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
    insightTitle: `${origin.name}–${dest.name} taşınmasında bilmeniz gerekenler`,
    insightLead: `${dest.name} varışında evden eve ve parça eşya teslim planı ${destDistricts} üzerinden çıkar.`,
    insightPoints: insightPointsFor(origin, dest, km, highway, haul),
    splitTitle,
    splitLead,
    splitCta: "Size Özel Fiyat Al",
    priceIntro: `Bu sayfada kesin veya sabit bir tarife yayınlanmaz. ${route.from.name} ${route.to.name} nakliyat fiyatları aşağıdaki unsurlara göre çıkar.`,
    priceCta: "Rotanıza Özel Fiyat Al",
    formTitle: `${route.from.name} ${route.to.name} Evden Eve Nakliyat Fiyatınızı Öğrenin`,
    formLead: "Ev tipi, kat ve taşınma tarihinizi paylaşın; evden eve veya parça eşya taşıma seçeneklerini değerlendirelim.",
    finalTitle: `${route.from.name} → ${route.to.name} eşyanız için fiyat alın`,
    finalLead:
      "Eşyanızın türünü, tarihini ve taşıma detaylarını iletin. Rotanıza uygun araç seçeneklerini değerlendirelim.",
    priceFactors,
    process,
    faqs,
    ctaNote: `${route.from.name} → ${route.to.name} rotanıza özel teklif için eşya bilgisi yeterlidir. WhatsApp üzerinden de fiyat sorabilirsiniz.`,
    headings,
    showParsiyelBlock: showParsiyel,
    parsiyelTitle: `${route.from.name} ${route.to.name} Parça Eşya Taşıma`,
    parsiyelLead: `Parça eşya, tüm evi doldurmayan gönderilerde birkaç parça veya oda ölçeğinin taşınmasıdır. ${route.from.name}–${route.to.name} hattında öğrenci eşyası da bu kapsamda değerlendirilebilir.`,
    parsiyelPoints: [
      {
        title: "Parça eşya nedir?",
        text: "Birkaç parça mobilya, koli veya oda ölçeğinde eşyanın taşınmasıdır. Süre yükleme ve teslim adresine bağlı değişir.",
      },
      {
        title: "Ne zaman mantıklı olabilir?",
        text: "Öğrenci eşyası, birkaç kolilik gönderi veya tüm evden küçük hacimlerde bakılır.",
      },
      {
        title: "Evden eve farkı",
        text: "Evden eve taşınma evi birlikte planlar. Parça eşyada hacim daha küçüktür; net varış yükleme gününe bağlıdır.",
      },
      {
        title: "Fiyat nasıl oluşur?",
        text: "Hacim, kat, durak ve tarih birlikte değerlendirilir. Parça eşya için de sabit tarife yayınlanmaz.",
      },
    ],
  };
}

export const homeFaqs: FaqItem[] = [
  {
    question: "Hangi illere nakliyat yapıyorsunuz?",
    answer:
      "Türkiye genelinde 81 il ve ilçeler arasında şehir içi, ilçeden ilçeye ve şehirler arası evden eve nakliyat talebi alınır. Katalogdaki rota sayfaları sık aranan hatlardır; diğer il kombinasyonlarında da resimli taşınma sayfası açılır.",
  },
  {
    question: "Evden eve ve parça eşya nedir?",
    answer:
      "Evden eve nakliyatta evinizin eşyası birlikte planlanır. Parça eşya ve öğrenci eşyası, tüm evi doldurmayan daha küçük gönderiler içindir.",
  },
  {
    question: "Fiyatı neler etkiler?",
    answer:
      "Mesafe, eşya hacmi, araç tipi, kat/asansör, sezon ve teslim noktasının site veya müstakil ev olması tarifeyi belirler. Süre rota ve trafik koşullarına göre değişebilir.",
  },
  {
    question: "Kamyonet ile şehirlerarası gider misiniz?",
    answer:
      "Parça eşya, öğrenci eşyası ve dar sokak teslimlerinde kamyonet; tüm ev taşınmasında kamyon değerlendirilir.",
  },
  {
    question: "Ne kadar sürede teklif alırım?",
    answer:
      "Form veya WhatsApp ile eşya bilgisi geldiğinde aynı gün dönüş hedeflenir; yoğunluğa göre süre değişebilir.",
  },
];
