import type { CityHubRecord } from "@/lib/hubs";
import type { FaqItem } from "@/lib/content";
import { districtsOfProvince } from "@/lib/places";
import { joinTr } from "@/lib/utils";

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

export function buildHubContent(hub: CityHubRecord): CityHubContent {
  const city = hub.location;
  const districtPlaces = city.type === "city" ? districtsOfProvince(city.slug) : [];
  const districtNames =
    districtPlaces.length > 0 ? districtPlaces.map((item) => item.name) : city.popularDistricts;
  const districts = joinTr(districtNames.slice(0, 5));

  const summary = [
    `${city.name}, ${city.region} Bölgesi’nde evden eve nakliyat, parça eşya ve öğrenci eşyası taşıma taleplerinin alındığı bir ildir.`,
    `${city.name}’dan Türkiye’nin farklı şehirlerine ve Türkiye’nin farklı noktalarından ${city.name}’a evden eve ve parça eşya taşıma talepleri bu sayfadan oluşturulabilir.`,
    `Yükleme ve teslim planı ${districts} başta olmak üzere il genelinde çıkar.`,
  ].join(" ");

  return {
    h1: `${city.name} Evden Eve Nakliyat`,
    lead: `${city.name} şehir içi evden eve nakliyat, ${city.name} ilçeleri arası taşınma ve ${city.name} çıkışlı/varışlı şehirler arası nakliyat taleplerinizi tek sayfada toplayın.`,
    summary,
    logistics: `${city.name} evden eve taşınma sürecinde apartman, site ve müstakil ev adresleri ayrı planlanır. Kat, asansör ve site girişi araç seçimini etkiler.`,
    komple: `Evden eve nakliyat, ${city.name} çıkışında veya varışında evinizin eşyasının birlikte planlanmasıdır.`,
    parsiyel: `Parça eşya ve öğrenci eşyası, ${city.name} içinde veya ${city.name} dışına tüm evi doldurmayan gönderilerde kullanılır.`,
    commercial: `Ofis taşıma, ${city.name} içinde de sunulur. Paketleme, sigorta, montaj veya dış cephe asansörü sunulduğu doğrulanmadan vaat edilmez; ihtiyacınız teklif formunda sorulur.`,
    priceFactors: [
      {
        title: "Mesafe ve güzergâh",
        text: `${city.name} çıkışlı, varışlı ve şehir içi hatlarda mesafe adrese göre değişir.`,
      },
      {
        title: "Eşya hacmi",
        text: "Tüm ev, birkaç oda veya parça eşya ayrımı aracı ve fiyatı etkiler.",
      },
      {
        title: "Yükleme ve teslim noktası",
        text: `${districts} gibi bölgelerde kat, asansör veya site girişi ayrı değerlendirilir.`,
      },
      {
        title: "Tarih",
        text: "Yükleme günü ve teslim penceresi teklife eklenir. Sabit tarife yayınlanmaz.",
      },
    ],
    districtsLead: `${city.name} içinde hizmet verilen ilçeler aşağıdadır. İlçeden ilçeye ve ilden ilçeye taşınma talepleri alınır.`,
    districtNames,
    faqs: [
      {
        question: `${city.name} nakliyat fiyatı nasıl çıkar?`,
        answer: `Kesin fiyat, ${city.name} yükleme/teslim adresi, eşya hacmi, evden eve veya parça eşya tercihi ve tarihe göre hesaplanır. Bu sayfada sabit tarife yoktur.`,
      },
      {
        question: `${city.name}’de evden eve mi parça eşya mı?`,
        answer: `Tüm ev taşınıyorsa evden eve; birkaç parça veya öğrenci eşyasında parça eşya konuşulur. ${city.name} için her iki seçenek de değerlendirilebilir.`,
      },
      {
        question: `${city.name} hangi şehirlere nakliyat yapılır?`,
        answer: `${city.name} içi, ${city.name} ilçeleri arası ve ${city.name} çıkışlı/varışlı şehirler arası evden eve nakliyat talepleri alınır.`,
      },
      {
        question: `${city.name} hangi ilçelere teslim yapılır?`,
        answer: `İl genelindeki ilçeler (${districts} dahil) seçicide yer alır. Dar sokak veya site teslimi adrese göre kamyonet gerektirebilir.`,
      },
      {
        question: `${city.name}’e kamyon veya kamyonet gider mi?`,
        answer: `Araç tipi eşya hacmi ve teslim adresine göre seçilir. Dar sokak veya site tesliminde kamyonet; tüm ev taşınmasında kamyon öne çıkar.`,
      },
      {
        question: `${city.name} nakliyat için nasıl teklif alırım?`,
        answer: `Bu sayfadaki varış seçicisinden veya formdan eşya, tarih ve adres bilgisi bırakın. Sabit tarife yoktur.`,
      },
    ],
  };
}

export function buildDistrictHubContent(hub: CityHubRecord, districtName: string, provinceName: string): CityHubContent {
  const base = buildHubContent(hub);
  const label = `${districtName}, ${provinceName}`;
  return {
    ...base,
    h1: `${districtName} Evden Eve Nakliyat`,
    lead: `${label} evden eve nakliyat: ${districtName} çıkışlı ve varışlı şehir içi, ilçeler arası ve şehirler arası eşya taşıma talepleriniz için ihtiyacınıza uygun seçenekleri görün.`,
    summary: `${districtName}, ${provinceName} ilçesidir. ${districtName}’dan diğer ilçelere, ${provinceName} dışına ve diğer illerden ${districtName}’a evden eve ve parça eşya taşıma talepleri bu sayfadan oluşturulabilir.`,
    logistics: `${districtName} yükleme ve teslim noktaları ${provinceName} içinde apartman, site ve müstakil ev adreslerine göre planlanır.`,
    komple: `Evden eve nakliyat, ${districtName} çıkışlı veya varışlı tüm ev taşınmalarında tercih edilir.`,
    parsiyel: `Parça eşya ve öğrenci eşyası, ${districtName} içinden veya ${districtName}’a daha küçük hacimli gönderilerde kullanılır.`,
    commercial: `Ofis taşıma ${districtName} / ${provinceName} içinde de sunulur. Paketleme, sigorta, montaj veya dış cephe asansörü ihtiyacı formda sorulur; bu sayfada vaat edilmez.`,
    faqs: base.faqs.map((item) => ({
      question: item.question.replaceAll(hub.location.name, districtName),
      answer: item.answer.replaceAll(hub.location.name, `${districtName} (${provinceName})`),
    })),
  };
}
