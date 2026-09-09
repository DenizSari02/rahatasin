import type { CityHubRecord } from "@/lib/hubs";
import type { FaqItem } from "@/lib/content";
import { districtsOfProvince } from "@/lib/places";
import { joinTr, variantIndex } from "@/lib/utils";

export type CityHubContent = {
  h1: string;
  lead: string;
  summary: string;
  logistics: string;
  komple: string;
  parsiyel: string;
  commercial: string;
  priceFactors: { title: string; text: string }[];
  districtsLead: string;
  districtNames: string[];
  faqs: FaqItem[];
};

function cargoHint(hub: CityHubRecord): string {
  return joinTr(hub.location.cargoTypes.slice(0, 3)) || "ticari ürün ve paletli yük";
}

function industryHint(hub: CityHubRecord): string {
  const areas = hub.location.industrialAreas ?? [];
  return areas.length > 0 ? joinTr(areas.slice(0, 2)) : `${hub.location.name} ticaret ve yükleme noktaları`;
}

function economyHint(hub: CityHubRecord): string {
  const map: Record<string, string> = {
    sanayi: "sanayi sevkiyatı",
    turizm: "işletme ve tedarik yükü",
    tarim: "tarım ve gıda ürünü",
    liman: "liman ve depo yükü",
    ticaret: "ticari ürün sevkiyatı",
    enerji: "saha ekipmanı ve ticari mal",
    madencilik: "sanayi malzemesi",
  };
  return hub.location.economy.map((item) => map[item] ?? item).slice(0, 2).join(" ve ") || "ticari yük";
}

export function buildHubContent(hub: CityHubRecord): CityHubContent {
  const city = hub.location;
  const districtPlaces = city.type === "city" ? districtsOfProvince(city.slug) : [];
  const districtNames =
    districtPlaces.length > 0 ? districtPlaces.map((item) => item.name) : city.popularDistricts;
  const districts = joinTr(districtNames.slice(0, 5));
  const v = variantIndex(hub.slug, 3);

  const summary = [
    `${city.name}, ${city.region} Bölgesi’nde ${economyHint(hub)} ve ${cargoHint(hub)} taleplerinin alındığı bir ildir.`,
    `${city.name}’dan Türkiye’nin farklı şehirlerine ve Türkiye’nin farklı noktalarından ${city.name}’a ticari yük, komple ve parsiyel nakliye talepleri bu sayfadan oluşturulabilir.`,
    `Yükleme ve teslim planı ${districts} başta olmak üzere ${industryHint(hub)} çevresinde çıkar.`,
  ].join(" ");

  const leadVariants = [
    `${city.name}’den Türkiye’nin farklı noktalarına göndereceğiniz ticari yükler için yük bilgilerinizi paylaşın; talebiniz ilgili yetkili işletmeye yönlendirilir.`,
    `${city.name} çıkışlı veya varışlı şehir içi ve şehirler arası ticari yük taşımacılığı için rota ve yük detaylarınızı iletin.`,
    `${city.name} ticari nakliyat: komple, parsiyel ve paletli yük ihtiyaçlarınızı bu sayfadan talep edin.`,
  ];

  return {
    h1: `${city.name} Nakliyat`,
    lead: leadVariants[v],
    summary,
    logistics: `${city.name} ticari yük sürecinde depo, sanayi sitesi ve işletme adresleri ayrı planlanır. Rampa, forklift ve site girişi araç seçimini etkiler. ${city.highway} güzergâhı sık kullanılır.`,
    komple: `Komple yük taşıma, ${city.name} çıkışında veya varışında işletme yükünün uygun araçla tek sevkiyat olarak planlanmasıdır.`,
    parsiyel: `Parsiyel yük, ${city.name} içinde veya ${city.name} dışına tam araç doldurmayan ticari gönderilerde kullanılır. ${cargoHint(hub)} bu kapsamda değerlendirilebilir.`,
    commercial: `${city.name} hattında ${cargoHint(hub)} taşınabilir. Makine/ekipman, paletli ürün ve ticari mal talepleri formda toplanır. Tehlikeli madde, soğuk zincir veya gabari dışı taşıma bu sayfada vaat edilmez.`,
    priceFactors: [
      {
        title: "Mesafe ve güzergâh",
        text: `${city.name} çıkışlı, varışlı ve şehir içi hatlarda mesafe adrese göre değişir.`,
      },
      {
        title: "Yük hacmi",
        text: "Komple, parsiyel veya palet/koli sayısı aracı ve fiyatı etkiler.",
      },
      {
        title: "Yükleme ve teslim noktası",
        text: `${districts} gibi bölgelerde rampa, forklift veya manuel yükleme ayrı değerlendirilir.`,
      },
      {
        title: "Tarih",
        text: "Yükleme günü ve teslim penceresi teklife eklenir. Sabit tarife yayınlanmaz.",
      },
    ],
    districtsLead: `${city.name} içinde hizmet verilen ilçeler aşağıdadır. İlçeden ilçeye ve ilden ilçeye ticari yük talepleri alınır.`,
    districtNames,
    faqs: [
      {
        question: `${city.name} nakliyat fiyatı nasıl çıkar?`,
        answer: `Kesin fiyat, ${city.name} yükleme/teslim adresi, yük hacmi, komple veya parsiyel tercihi ve tarihe göre hesaplanır. Bu sayfada sabit tarife yoktur.`,
      },
      {
        question: `${city.name}’de komple mi parsiyel mi?`,
        answer: `Tam araç dolduran gönderilerde komple; birkaç palet veya koli ölçeğinde parsiyel konuşulur. ${city.name} için her iki seçenek de değerlendirilebilir.`,
      },
      {
        question: `${city.name} hangi şehirlere nakliyat yapılır?`,
        answer: `${city.name} içi, ${city.name} ilçeleri arası ve ${city.name} çıkışlı/varışlı şehirler arası ticari yük talepleri alınır.`,
      },
      {
        question: `${city.name} hangi ilçelere teslim yapılır?`,
        answer: `İl genelindeki ilçeler (${districts} dahil) seçicide yer alır. Dar sokak veya sanayi sitesi teslimi adrese göre kamyonet gerektirebilir.`,
      },
      {
        question: `${city.name}’e kamyon veya kamyonet gider mi?`,
        answer: `Araç tipi yük hacmi ve teslim adresine göre yetkili işletme tarafından değerlendirilir. Dar sokak veya mağaza tesliminde kamyonet; komple yükte kamyon öne çıkar.`,
      },
      {
        question: `${city.name} nakliyat için nasıl teklif alırım?`,
        answer: `Bu sayfadaki varış seçicisinden veya formdan yük, tarih ve adres bilgisi bırakın. Talebiniz ilgili yetkili işletmeye yönlendirilir; sabit tarife yoktur.`,
      },
    ],
  };
}

export function buildDistrictHubContent(hub: CityHubRecord, districtName: string, provinceName: string): CityHubContent {
  const city = hub.location;
  const districtPlaces = city.type === "city" ? districtsOfProvince(city.slug) : [];
  const siblingNames = districtPlaces.map((item) => item.name).filter((name) => name !== districtName);
  const nearby = joinTr(siblingNames.slice(0, 4));
  const v = variantIndex(`${hub.slug}-${districtName}`, 3);
  const cargo = cargoHint(hub);
  const industry = industryHint(hub);

  const leadVariants = [
    `${districtName}, ${provinceName} içindeki işletmelerin ticari ürün, ekipman, paletli yük ve diğer nakliye ihtiyaçları için teklif alın.`,
    `${districtName} çıkışlı ve varışlı ticari yük taşımacılığı: şehir içi, ilçeler arası ve şehirler arası sevkiyat taleplerinizi paylaşın.`,
    `${districtName} nakliyat sayfasında ${provinceName} işletmeleri paletli ürün, koli ve ekipman taleplerini ilgili yetkili işletmeye iletebilir.`,
  ];

  const summaryVariants = [
    `${districtName}, ${provinceName} ilçesidir. ${districtName}’dan diğer ilçelere, ${provinceName} dışına ve diğer illerden ${districtName}’a ticari yük ve parsiyel nakliye talepleri bu sayfadan oluşturulabilir. ${cargo} öne çıkar.`,
    `${provinceName} / ${districtName} hattında ${economyHint(hub)} planlanır. ${nearby ? `Yakın ilçeler: ${nearby}.` : `${city.region} içi teslimler adrese göre çıkar.`}`,
    `${districtName} ticari nakliyatı ${industry} çevresindeki depo ve işletme adreslerine göre şekillenir. ${city.highway} güzergâhı ${provinceName} çıkışında sık kullanılır.`,
  ];

  return {
    h1: `${districtName} Nakliyat`,
    lead: leadVariants[v],
    summary: summaryVariants[v],
    logistics: `${districtName} yükleme ve teslim noktaları ${provinceName} içinde depo, sanayi sitesi ve ticari adreslere göre planlanır. Rampa veya forklift ihtiyacı araç seçimini etkiler.`,
    komple: `Komple yük taşıma, ${districtName} çıkışlı veya varışlı tek sevkiyatlı ticari yüklerde tercih edilir.`,
    parsiyel: `Parsiyel yük, ${districtName} içinden veya ${districtName}’a tam araç doldurmayan gönderilerde kullanılır. ${cargo} bu ölçekte değerlendirilebilir.`,
    commercial: `${districtName} / ${provinceName} içinde ${cargo} taşınabilir. Makine ve ekipman talepleri formda toplanır; özel yetki gerektiren taşımalar bu sayfada vaat edilmez.`,
    priceFactors: [
      {
        title: "Mesafe ve güzergâh",
        text: `${districtName} çıkışlı ve varışlı hatlarda mesafe ${provinceName} içi veya şehirler arası adrese göre değişir.`,
      },
      {
        title: "Yük hacmi",
        text: `${districtName} taleplerinde palet, koli veya ekipman ölçüsü aracı belirler.`,
      },
      {
        title: "Yükleme ve teslim noktası",
        text: `${districtName} içinde rampa, forklift veya manuel yükleme ayrı değerlendirilir.`,
      },
      {
        title: "Tarih",
        text: "Yükleme günü teklife eklenir. Sabit tarife yayınlanmaz.",
      },
    ],
    districtsLead: `${provinceName} içinde ${districtName} ile birlikte diğer ilçeler seçicide yer alır.`,
    districtNames: districtPlaces.length > 0 ? districtPlaces.map((item) => item.name) : city.popularDistricts,
    faqs: [
      {
        question: `${districtName} nakliyat fiyatı nasıl çıkar?`,
        answer: `Kesin fiyat, ${districtName} (${provinceName}) yükleme/teslim adresi, yük hacmi ve tarihe göre hesaplanır. Sabit tarife yoktur.`,
      },
      {
        question: `${districtName}’de paletli yük taşınır mı?`,
        answer: `Paletli ticari ürün talepleri alınır. Palet sayısı ve yükleme şekli teklifi etkiler.`,
      },
      {
        question: `${districtName} hangi şehirlere nakliyat yapılır?`,
        answer: `${districtName} içi, ${provinceName} ilçeleri arası ve ${districtName} çıkışlı/varışlı şehirler arası ticari yük talepleri alınır.`,
      },
      {
        question: `${districtName} hangi ilçelere teslim yapılır?`,
        answer: nearby
          ? `${provinceName} içindeki ilçeler (${nearby} dahil) seçicide yer alır.`
          : `${provinceName} ilçeleri seçicide yer alır. Teslim adrese göre planlanır.`,
      },
      {
        question: `${districtName}’e kamyon veya kamyonet gider mi?`,
        answer: `Araç tipi yük hacmine ve ${districtName} teslim adresine göre yetkili işletme tarafından değerlendirilir. Dar sokak veya mağaza tesliminde kamyonet öne çıkabilir.`,
      },
      {
        question: `${districtName} nakliyat için nasıl teklif alırım?`,
        answer: `Bu sayfadaki formdan yük, tarih ve iletişim bilgisi bırakın. Talebiniz ilgili yetkili işletmeye yönlendirilir; sabit tarife yoktur.`,
      },
    ],
  };
}
