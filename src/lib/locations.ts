import { HUB_SLUG } from "@/lib/constants";

export { HUB_SLUG };

export type Region =
  | "Ege"
  | "Marmara"
  | "İç Anadolu"
  | "Akdeniz"
  | "Karadeniz"
  | "Doğu Anadolu"
  | "Güneydoğu Anadolu";

export type EconomyFocus =
  | "sanayi"
  | "turizm"
  | "tarim"
  | "liman"
  | "ticaret"
  | "enerji"
  | "madencilik";

export type LocationType = "city" | "district";

/** city = il (province). Tip adı geriye dönük uyumluluk için "city" kalır. */
export type Location = {
  slug: string;
  name: string;
  plateCode: string;
  region: Region;
  description: string;
  popularDistricts: string[];
  type: LocationType;
  parentSlug?: string;
  /** İlçe için bağlı il slug'ı (parentSlug ile aynı; açık alias). */
  provinceSlug?: string;
  routeEndpoint: boolean;
  indexable: boolean;
  distanceFromIzmirKm: number;
  highway: string;
  economy: EconomyFocus[];
  cargoTypes: string[];
  arrivalNotes: string;
  heroImage?: string;
  imageAlt?: string;
  imageSource?: string;
  imageLicense?: string;
  imageAttribution?: string;
  populationTier?: number;
  commercialTier?: number;
  logisticsTier?: number;
  industrialAreas?: string[];
};

export type IzmirDistrict = {
  slug: string;
  name: string;
  province: string;
  description: string;
  character: "sanayi" | "liman" | "konut" | "ticaret" | "lojistik";
  loadingNote: string;
  routeEndpoint: boolean;
  indexable: boolean;
  heroImage?: string;
  imageAlt?: string;
  imageSource?: string;
  imageLicense?: string;
  imageAttribution?: string;
};

export const izmirDistricts: IzmirDistrict[] = [
  {
    slug: "bornova",
    name: "Bornova",
    province: "izmir",
    description:
      "Bornova, üniversite, ticaret ve doğu çıkışlı sanayi yükünün yoğunlaştığı İzmir ilçesidir. Ankara ve İç Anadolu hatlarında sık yükleme noktasıdır.",
    character: "ticaret",
    loadingNote:
      "Bornova ve Işıkkent çevresinde depo, tır parkı ve doğu istikameti yüklemeleri planlanır.",
    routeEndpoint: false,
    indexable: false,
  },
  {
    slug: "karsiyaka",
    name: "Karşıyaka",
    province: "izmir",
    description:
      "Karşıyaka, İzmir’in kuzey yakasında konut, ofis ve perakende teslimatlarının yoğun olduğu ilçedir. Körfez hattı ve kuzey çıkışları için pratik bir yükleme bölgesidir.",
    character: "konut",
    loadingNote:
      "Karşıyaka’da plaza ve ticari teslimler; dar sokaklarda kamyonet tercih edilir.",
    routeEndpoint: false,
    indexable: false,
  },
  {
    slug: "konak",
    name: "Konak",
    province: "izmir",
    description:
      "Konak, İzmir’in tarihi ve ticari merkezidir. Ofis taşımaları, mağaza sevkiyatı ve şehir içi aktarma işleri bu ilçede toplanır.",
    character: "ticaret",
    loadingNote:
      "Konak ve Alsancak’ta zaman pencereli teslimat ve küçük araç planlaması gerekir.",
    routeEndpoint: false,
    indexable: false,
  },
  {
    slug: "buca",
    name: "Buca",
    province: "izmir",
    description:
      "Buca, konut ve ticaret yoğunluğu yüksek bir ilçedir. Esnaf sevkiyatı, koli ve paletli ticari yük sık görülür.",
    character: "konut",
    loadingNote:
      "Buca’da depo ve ticari yüklemelerde rampa ve park izni önceden netleştirilir.",
    routeEndpoint: false,
    indexable: false,
  },
  {
    slug: "bayrakli",
    name: "Bayraklı",
    province: "izmir",
    description:
      "Bayraklı, İzmir’in yeni iş merkezi ve plaza bölgesidir. Ofis taşıması, IT ekipmanı ve ticari eşya hareketi yoğundur.",
    character: "ticaret",
    loadingNote:
      "Bayraklı plaza teslimlerinde randevulu yükleme ve asansör rezervasyonu yapılır.",
    routeEndpoint: false,
    indexable: false,
  },
  {
    slug: "gaziemir",
    name: "Gaziemir",
    province: "izmir",
    description:
      "Gaziemir, havalimanı, serbest bölge ve güney çıkışlı kargo akışının merkezidir. Antalya ve Muğla hatlarında sık kullanılır.",
    character: "lojistik",
    loadingNote:
      "Gaziemir ve havalimanı aksında paletli kargo, serbest bölge ve depo teslimleri öne çıkar.",
    routeEndpoint: false,
    indexable: false,
  },
  {
    slug: "kemalpasa",
    name: "Kemalpaşa",
    province: "izmir",
    description:
      "Kemalpaşa, İzmir’in en güçlü organize sanayi bölgelerinden birine ev sahipliği yapar. Fabrika çıkışlı komple yükler buradan kalkar.",
    character: "sanayi",
    loadingNote:
      "Kemalpaşa OSB’de rampa, forklift ve saha teslimi ile fabrika yüklemesi yapılır.",
    routeEndpoint: false,
    indexable: false,
  },
  {
    slug: "torbali",
    name: "Torbalı",
    province: "izmir",
    description:
      "Torbalı, tarım, gıda işleme ve Aydın yönü lojistiğinin durak noktasıdır. Güney Ege sevkiyatlarında tampon depo işlevi görür.",
    character: "sanayi",
    loadingNote:
      "Torbalı’da gıda ve tarım yükü için soğuk zincir veya kapalı kasa planlanabilir.",
    routeEndpoint: false,
    indexable: false,
  },
  {
    slug: "menemen",
    name: "Menemen",
    province: "izmir",
    description:
      "Menemen, tarım ve kuzey İzmir sanayisinin geçiş ilçesidir. İstanbul ve Marmara yönü çıkışlarında sık yükleme yapılır.",
    character: "lojistik",
    loadingNote:
      "Menemen’den tarım ürünü ve kuzey istikameti kamyon yüklemeleri yoğunlaşır.",
    routeEndpoint: false,
    indexable: false,
  },
  {
    slug: "cigli",
    name: "Çiğli",
    province: "izmir",
    description:
      "Çiğli, Atatürk Organize Sanayi ve kuzey liman aksına yakınlığıyla sanayi nakliyesinde kritik bir ilçedir.",
    character: "sanayi",
    loadingNote:
      "Çiğli AOSB çıkışlı makine, yedek parça ve paletli sanayi yükü alınır.",
    routeEndpoint: false,
    indexable: false,
  },
  {
    slug: "aliaga",
    name: "Aliağa",
    province: "izmir",
    description:
      "Aliağa, liman, petrokimya ve ağır sanayi yükünün İzmir’deki ana üssüdür. Konteyner ve proje kargo buradan bağlanır.",
    character: "liman",
    loadingNote:
      "Aliağa liman ve rafineri sahalarında ağır yük, konteyner ve endüstriyel ekipman yüklemesi yapılır.",
    routeEndpoint: false,
    indexable: false,
  },
  {
    slug: "menderes",
    name: "Menderes",
    province: "izmir",
    description:
      "Menderes, tarım, depo ve güney sahil çıkışının birleştiği ilçedir. Bodrum, Kuşadası ve Datça yönü sevkiyatlarda kullanılır.",
    character: "lojistik",
    loadingNote:
      "Menderes’te sera, tarım ve güney sahil hatları için kamyonet-kamyon karışık filo planlanır.",
    routeEndpoint: false,
    indexable: false,
  },
];

const cities: Location[] = [
  {
    slug: "adana",
    name: "Adana",
    plateCode: "01",
    region: "Akdeniz",
    description:
      "Adana, Çukurova tarımı ve tekstil sanayisinin lojistik merkezidir. İzmir hattında pamuk, gıda ve paletli ticari yük hareketi yoğundur.",
    popularDistricts: ["Seyhan", "Çukurova", "Yüreğir", "Sarıçam"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 900,
    highway: "İzmir–Aydın–Denizli–Mersin otoyolu ve D400 Adana bağlantısı",
    economy: ["tarim", "sanayi", "ticaret"],
    cargoTypes: ["tarım ürünü", "tekstil", "gıda", "paletli ticari yük"],
    arrivalNotes:
      "Seyhan ve Çukurova depolarında paletli teslim, Yüreğir OSB’de rampa indirme planlanır.",
  },
  {
    slug: "adiyaman",
    name: "Adıyaman",
    plateCode: "02",
    region: "Güneydoğu Anadolu",
    description:
      "Adıyaman, tarım ve enerji yatırımlarının büyüdüğü bir ildir. İzmir’den uzun mesafe komple kamyon seferleri ile bağlanır.",
    popularDistricts: ["Merkez", "Kahta", "Besni"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 1100,
    highway: "İzmir–Konya/Adana koridoru üzerinden Güneydoğu bağlantısı",
    economy: ["tarim", "enerji", "ticaret"],
    cargoTypes: ["inşaat malzemesi", "gıda", "tarım ekipmanı"],
    arrivalNotes:
      "Merkez ve Kahta’da şantiye sahası teslimi; dar cadde teslimlerinde kamyonet aktarması yapılır.",
  },
  {
    slug: "afyonkarahisar",
    name: "Afyonkarahisar",
    plateCode: "03",
    region: "Ege",
    description:
      "Afyonkarahisar, İzmir–Ankara ana karayolunun kavşak ilidir. Mermer, gıda ve termal tesis sevkiyatı bu hatta sık taşınır.",
    popularDistricts: ["Merkez", "Sandıklı", "Dinar", "Bolvadin"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 320,
    highway: "İzmir–Uşak–Afyon D300 / O-5 bağlantılı İç Anadolu çıkışı",
    economy: ["madencilik", "tarim", "turizm"],
    cargoTypes: ["mermer", "gıda", "mermer plaka", "tesis ekipmanı"],
    arrivalNotes:
      "Organize sanayi ve mermer sahalarında vinçli indirme; termal otel teslimlerinde randevu alınır.",
  },
  {
    slug: "agri",
    name: "Ağrı",
    plateCode: "04",
    region: "Doğu Anadolu",
    description:
      "Ağrı, yüksek rakımlı Doğu Anadolu ticaretinin durak noktasıdır. İzmir çıkışlı uzun hatlarda kış planlaması kritiktir.",
    popularDistricts: ["Merkez", "Doğubayazıt", "Patnos"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 1550,
    highway: "İzmir–Ankara–Erzurum–Ağrı doğu koridoru",
    economy: ["tarim", "ticaret", "enerji"],
    cargoTypes: ["gıda", "yakıt dışı ticari yük", "ticari ürün", "yem"],
    arrivalNotes:
      "Doğubayazıt ve merkez teslimlerinde kış lastiği ve gündüz sürüş penceresi önerilir.",
  },
  {
    slug: "amasya",
    name: "Amasya",
    plateCode: "05",
    region: "Karadeniz",
    description:
      "Amasya, tarım ve gıda üretimiyle öne çıkan bir Karadeniz ilidir. İzmir’den gelen parsiyel hatlarda elma, gıda ve ticari ürün taşınır.",
    popularDistricts: ["Merkez", "Merzifon", "Suluova"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 950,
    highway: "İzmir–Ankara–Çorum–Amasya karayolu",
    economy: ["tarim", "ticaret"],
    cargoTypes: ["meyve", "gıda", "ticari ürün"],
    arrivalNotes:
      "Merzifon OSB ve merkez depo teslimi; tarihi çarşı çevresinde küçük araç aktarması gerekir.",
  },
  {
    slug: "ankara",
    name: "Ankara",
    plateCode: "06",
    region: "İç Anadolu",
    description:
      "Ankara, kamu, sanayi ve lojistik dağıtımın başkent üssüdür. İzmir–Ankara hattı komple TIR ve düzenli parsiyel ağının omurgalarındandır.",
    popularDistricts: ["Çankaya", "Yenimahalle", "Sincan", "Etimesgut", "Keçiören"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 580,
    highway: "İzmir–Afyon–Ankara D200/D650 ve O-4 bağlantılı başkent çıkışı",
    economy: ["ticaret", "sanayi"],
    cargoTypes: ["ofis ekipmanı", "sanayi yedek parçası", "paletli ticari yük", "ticari ürün"],
    arrivalNotes:
      "Sincan OSB rampa teslimi, Çankaya ofis taşımaları ve Yenimahalle depo indirmeleri ayrı planlanır.",
  },
  {
    slug: "antalya",
    name: "Antalya",
    plateCode: "07",
    region: "Akdeniz",
    description:
      "Antalya, turizm, tarım ve ihracat lojistiğinin Akdeniz üssüdür. İzmir hattında otel ekipmanı, sera ürünü ve sezonluk ticari yük öne çıkar.",
    popularDistricts: ["Muratpaşa", "Kepez", "Konyaaltı", "Aksu", "Dosemealtı"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 450,
    highway: "İzmir–Aydın–Denizli–Burdur–Antalya D650/D400",
    economy: ["turizm", "tarim", "ticaret"],
    cargoTypes: ["otel ekipmanı", "sera ürünü", "mobilya", "gıda"],
    arrivalNotes:
      "Lara-Kundu otel teslimleri ve Kepez depolarında gece indirme pencereleri sık kullanılır.",
  },
  {
    slug: "artvin",
    name: "Artvin",
    plateCode: "08",
    region: "Karadeniz",
    description:
      "Artvin, dağlık Karadeniz coğrafyasında sınır ticareti ve enerji projeleriyle tanınır. İzmir’den gelen yüklerde güzergâh ve aktarma planı özen ister.",
    popularDistricts: ["Merkez", "Hopa", "Borçka"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 1450,
    highway: "İzmir–Ankara–Erzurum veya Karadeniz sahil koridoru",
    economy: ["enerji", "ticaret", "tarim"],
    cargoTypes: ["proje kargo", "gıda", "inşaat malzemesi"],
    arrivalNotes:
      "Hopa liman aksı ve merkez vadi yollarında küçük kamyon veya aktarmalı teslim tercih edilir.",
  },
  {
    slug: "aydin",
    name: "Aydın",
    plateCode: "09",
    region: "Ege",
    description:
      "Aydın, İzmir’e komşu tarım ve turizm ilidir. İncir, zeytin, tekstil ve Kuşadası bağlantılı ticari yük bu kısa hatta yoğun akar.",
    popularDistricts: ["Efeler", "Nazilli", "Söke", "Kuşadası"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 120,
    highway: "İzmir–Aydın O-31 otoyolu",
    economy: ["tarim", "turizm", "sanayi"],
    cargoTypes: ["tarım ürünü", "tekstil", "ticari ürün", "ticari mal"],
    arrivalNotes:
      "Efeler ve Nazilli depo teslimi; Söke ovasında tarım sahası indirmesi yapılır.",
  },
  {
    slug: "balikesir",
    name: "Balıkesir",
    plateCode: "10",
    region: "Marmara",
    description:
      "Balıkesir, İzmir–İstanbul koridorunun Ege-Marmara geçiş ilidir. Tarım, madencilik ve Bandırma liman yükü bu hatta birleşir.",
    popularDistricts: ["Karesi", "Altıeylül", "Bandırma", "Edremit"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 175,
    highway: "İzmir–Manisa–Balıkesir D565 / Bandırma bağlantısı",
    economy: ["tarim", "madencilik", "liman"],
    cargoTypes: ["tarım ürünü", "maden ürünü", "liman kargo", "gıda"],
    arrivalNotes:
      "Bandırma liman saha teslimi ve Edremit körfez ilçelerinde kamyonet dağıtımı planlanır.",
  },
  {
    slug: "bilecik",
    name: "Bilecik",
    plateCode: "11",
    region: "Marmara",
    description:
      "Bilecik, seramik, mermer ve bozüyük sanayisiyle Marmara’nın üretim duraklarındandır. İzmir çıkışlı paletli sanayi yükü buraya iner.",
    popularDistricts: ["Merkez", "Bozüyük", "Osmaneli"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 420,
    highway: "İzmir–Bursa–Bilecik veya Eskişehir bağlantılı D650",
    economy: ["sanayi", "madencilik"],
    cargoTypes: ["seramik", "mermer", "sanayi hammaddesi"],
    arrivalNotes:
      "Bozüyük OSB rampa teslimi ve merkez seramik fabrikalarına saha indirme yapılır.",
  },
  {
    slug: "bingol",
    name: "Bingöl",
    plateCode: "12",
    region: "Doğu Anadolu",
    description:
      "Bingöl, Doğu Anadolu’da tarım ve enerji hatlarının geçiş ilidir. İzmir’den komple kamyon ile gıda ve yapı malzemesi taşınır.",
    popularDistricts: ["Merkez", "Genç", "Solhan"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 1350,
    highway: "İzmir–Malatya–Elazığ–Bingöl karayolu",
    economy: ["tarim", "enerji"],
    cargoTypes: ["gıda", "inşaat malzemesi", "ticari ürün"],
    arrivalNotes:
      "Merkez teslimlerinde kış şartları ve dağ geçitleri için esnek ETA verilir.",
  },
  {
    slug: "bitlis",
    name: "Bitlis",
    plateCode: "13",
    region: "Doğu Anadolu",
    description:
      "Bitlis, Van Gölü batısında tarım ve kırsal ticaretin durak ilidir. İzmir hattı uzun mesafe komple taşıma olarak kurgulanır.",
    popularDistricts: ["Merkez", "Tatvan", "Ahlat"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 1500,
    highway: "İzmir–Malatya–Bitlis / Tatvan güzergâhı",
    economy: ["tarim", "ticaret"],
    cargoTypes: ["gıda", "ticari ürün", "tarım girdisi"],
    arrivalNotes:
      "Tatvan sahil aksı ve merkez teslimlerinde aktarmalı dağıtım gerekebilir.",
  },
  {
    slug: "bolu",
    name: "Bolu",
    plateCode: "14",
    region: "Karadeniz",
    description:
      "Bolu, İstanbul–Ankara otoyolunun lojistik mola ve gıda üretim ilidir. İzmir’den gelen yükler O-5/O-4 üzerinden bağlanır.",
    popularDistricts: ["Merkez", "Gerede", "Mudurnu"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 580,
    highway: "İzmir–O-5–Gebze–O-4 Bolu geçişi",
    economy: ["tarim", "turizm", "ticaret"],
    cargoTypes: ["gıda", "orman ürünü", "otel tedariki"],
    arrivalNotes:
      "Gerede tır parkı aktarması ve merkez gıda tesislerine rampa teslimi yapılır.",
  },
  {
    slug: "burdur",
    name: "Burdur",
    plateCode: "15",
    region: "Akdeniz",
    description:
      "Burdur, İzmir–Antalya hattının Göller Yöresi durak ilidir. Mermer, tarım ve tesis ekipmanı bu kısa-orta mesafede taşınır.",
    popularDistricts: ["Merkez", "Bucak", "Gölhisar"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 340,
    highway: "İzmir–Denizli–Burdur D585/D650",
    economy: ["madencilik", "tarim"],
    cargoTypes: ["mermer", "tarım ürünü", "yem"],
    arrivalNotes:
      "Bucak mermer sahaları ve merkez depolarında vinç destekli indirme planlanır.",
  },
  {
    slug: "bursa",
    name: "Bursa",
    plateCode: "16",
    region: "Marmara",
    description:
      "Bursa, otomotiv ve tekstil sanayisinin Marmara üssüdür. İzmir–Bursa hattında yedek parça, konfeksiyon ve paletli ihracat yükü yoğundur.",
    popularDistricts: ["Osmangazi", "Nilüfer", "Yıldırım", "Gemlik"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 330,
    highway: "İzmir–Balıkesir–Bursa D565 / O-5 bağlantısı",
    economy: ["sanayi", "ticaret", "liman"],
    cargoTypes: ["otomotiv parçası", "tekstil", "paletli ihracat yükü"],
    arrivalNotes:
      "Nilüfer OSB just-in-time teslimleri ve Gemlik liman saha indirmeleri ayrı slotlanır.",
  },
  {
    slug: "canakkale",
    name: "Çanakkale",
    plateCode: "17",
    region: "Marmara",
    description:
      "Çanakkale, boğaz geçişi, tarım ve turizm lojistiğinin stratejik ilidir. İzmir hattında feribot/köprü planı ve tarım yükü birlikte düşünülür.",
    popularDistricts: ["Merkez", "Biga", "Çan", "Gelibolu"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 320,
    highway: "İzmir–Ayvalık–Çanakkale sahil ve iç Ege bağlantısı",
    economy: ["tarim", "turizm", "sanayi"],
    cargoTypes: ["tarım ürünü", "seramik", "turizm tedariki"],
    arrivalNotes:
      "Biga OSB ve merkez boğaz aksında geçiş saatine göre teslim planı yapılır.",
  },
  {
    slug: "cankiri",
    name: "Çankırı",
    plateCode: "18",
    region: "İç Anadolu",
    description:
      "Çankırı, İç Anadolu’nun tuz, tarım ve ara sanayi durak ilidir. İzmir’den Ankara üzerinden parsiyel tamamlanır.",
    popularDistricts: ["Merkez", "Çerkeş", "Ilgaz"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 720,
    highway: "İzmir–Ankara–Çankırı karayolu",
    economy: ["tarim", "madencilik"],
    cargoTypes: ["yem", "inşaat malzemesi", "gıda"],
    arrivalNotes: "Merkez teslimlerinde Ankara aktarmalı parsiyel dağıtım sık kullanılır.",
  },
  {
    slug: "corum",
    name: "Çorum",
    plateCode: "19",
    region: "Karadeniz",
    description:
      "Çorum, bakır, gıda ve makine yan sanayisiyle öne çıkar. İzmir hattında paletli sanayi yükü ve ticari ürün birlikte taşınır.",
    popularDistricts: ["Merkez", "Sungurlu", "Osmancık"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 850,
    highway: "İzmir–Ankara–Çorum D785 bağlantısı",
    economy: ["sanayi", "tarim"],
    cargoTypes: ["döküm ürünü", "gıda", "makine aksamı"],
    arrivalNotes: "Organize sanayi rampa teslimi ve Sungurlu aksında fabrika sahası indirme yapılır.",
  },
  {
    slug: "denizli",
    name: "Denizli",
    plateCode: "20",
    region: "Ege",
    description:
      "Denizli, tekstil ve mermer ihracatının Ege üssüdür. İzmir–Denizli kısa hattında günlük kamyon ve parsiyel seferler çalışır.",
    popularDistricts: ["Merkezefendi", "Pamukkale", "Çivril", "Tavas"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 230,
    highway: "İzmir–Aydın–Denizli O-31/D320",
    economy: ["sanayi", "madencilik", "turizm"],
    cargoTypes: ["tekstil", "mermer", "havlu-bornoz", "ihracat paleti"],
    arrivalNotes:
      "Organize sanayi tekstil tesisleri ve Pamukkale otel teslimleri ayrı araç tipiyle planlanır.",
  },
  {
    slug: "diyarbakir",
    name: "Diyarbakır",
    plateCode: "21",
    region: "Güneydoğu Anadolu",
    description:
      "Diyarbakır, Güneydoğu’nun ticaret ve tarım dağıtım merkezidir. İzmir’den uzun mesafe komple ve parsiyel hatlarla bağlanır.",
    popularDistricts: ["Kayapınar", "Bağlar", "Yenişehir", "Sur"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 1350,
    highway: "İzmir–Adana/Gaziantep–Diyarbakır Güneydoğu koridoru",
    economy: ["ticaret", "tarim", "sanayi"],
    cargoTypes: ["gıda", "inşaat malzemesi", "tekstil", "ticari ürün"],
    arrivalNotes:
      "Kayapınar depo bölgesi ve Bağlar ticari teslimlerinde sabah indirme pencereleri tercih edilir.",
  },
  {
    slug: "edirne",
    name: "Edirne",
    plateCode: "22",
    region: "Marmara",
    description:
      "Edirne, Avrupa kapısı ve Trakya tarım lojistiğinin uç ilidir. İzmir yükü İstanbul/Tekirdağ üzerinden kapıya iner.",
    popularDistricts: ["Merkez", "Keşan", "Uzunköprü"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 520,
    highway: "İzmir–O-5–İstanbul–D100 Edirne",
    economy: ["tarim", "ticaret"],
    cargoTypes: ["tarım ürünü", "sınır ticareti yükü", "gıda"],
    arrivalNotes:
      "Keşan ve merkez gümrük aksında belge ve randevu kontrolü ile teslim yapılır.",
  },
  {
    slug: "elazig",
    name: "Elazığ",
    plateCode: "23",
    region: "Doğu Anadolu",
    description:
      "Elazığ, maden, tarım ve Doğu Anadolu geçiş lojistiğinin durak ilidir. İzmir’den gelen komple kamyonlar Malatya üzerinden bağlanır.",
    popularDistricts: ["Merkez", "Kovancılar", "Maden"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 1200,
    highway: "İzmir–Kayseri/Malatya–Elazığ karayolu",
    economy: ["madencilik", "tarim", "sanayi"],
    cargoTypes: ["maden ürünü", "gıda", "inşaat malzemesi"],
    arrivalNotes: "Merkez OSB ve Kovancılar aksında saha teslimi planlanır.",
  },
  {
    slug: "erzincan",
    name: "Erzincan",
    plateCode: "24",
    region: "Doğu Anadolu",
    description:
      "Erzincan, tarım ve bakır koridorunun Doğu Anadolu durak ilidir. İzmir hattında kış geçitleri dikkate alınarak sefer kurulur.",
    popularDistricts: ["Merkez", "Tercan", "Üzümlü"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 1250,
    highway: "İzmir–Sivas–Erzincan veya Erzurum bağlantısı",
    economy: ["tarim", "madencilik"],
    cargoTypes: ["gıda", "bakır aksam", "ticari ürün"],
    arrivalNotes: "Merkez teslimlerinde kış lastiği ve gündüz varış penceresi önerilir.",
  },
  {
    slug: "erzurum",
    name: "Erzurum",
    plateCode: "25",
    region: "Doğu Anadolu",
    description:
      "Erzurum, Doğu Anadolu’nun lojistik dağıtım başkentidir. İzmir’den uzun hatlarda gıda, yapı ve kış tedariki taşınır.",
    popularDistricts: ["Yakutiye", "Palandöken", "Aziziye"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 1400,
    highway: "İzmir–Ankara–Sivas–Erzurum doğu koridoru",
    economy: ["ticaret", "turizm", "tarim"],
    cargoTypes: ["gıda", "kış tedariki", "inşaat malzemesi"],
    arrivalNotes:
      "Palandöken otel ve Yakutiye depo teslimlerinde kar lastiği ve zincir bulundurulur.",
  },
  {
    slug: "eskisehir",
    name: "Eskişehir",
    plateCode: "26",
    region: "İç Anadolu",
    description:
      "Eskişehir, raylı sistem, gıda ve üniversite kenti lojistiğinin durak ilidir. İzmir–Eskişehir hattı orta mesafede düzenli parsiyel taşır.",
    popularDistricts: ["Odunpazarı", "Tepebaşı", "Sivrihisar"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 410,
    highway: "İzmir–Kütahya–Eskişehir D650",
    economy: ["sanayi", "ticaret"],
    cargoTypes: ["makine", "gıda", "e-ticaret koli"],
    arrivalNotes:
      "Tepebaşı OSB rampa teslimi ve Odunpazarı konut teslimlerinde kamyonet aktarması yapılır.",
  },
  {
    slug: "gaziantep",
    name: "Gaziantep",
    plateCode: "27",
    region: "Güneydoğu Anadolu",
    description:
      "Gaziantep, ihracat, gıda ve tekstil sanayisinin Güneydoğu üssüdür. İzmir hattında komple TIR ve düzenli parsiyel yoğun çalışır.",
    popularDistricts: ["Şahinbey", "Şehitkamil", "Oğuzeli"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 1100,
    highway: "İzmir–Adana–Osmaniye–Gaziantep O-52 bağlantısı",
    economy: ["sanayi", "ticaret", "tarim"],
    cargoTypes: ["gıda", "tekstil", "makine", "ihracat paleti"],
    arrivalNotes:
      "5. Organize ve Şehitkamil depo bölgesinde rampa + forklift teslimi standarttır.",
  },
  {
    slug: "giresun",
    name: "Giresun",
    plateCode: "28",
    region: "Karadeniz",
    description:
      "Giresun, fındık ve sahil ticaretiyle tanınır. İzmir’den Karadeniz sahil veya iç Anadolu aktarmalı hatlarla bağlanır.",
    popularDistricts: ["Merkez", "Bulancak", "Espiye"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 1150,
    highway: "İzmir–Ankara–Samsun–Giresun sahil yolu",
    economy: ["tarim", "ticaret"],
    cargoTypes: ["fındık", "gıda", "ticari ürün"],
    arrivalNotes: "Sahil D010 üzerindeki dar kesimlerde küçük kamyon teslimi tercih edilir.",
  },
  {
    slug: "gumushane",
    name: "Gümüşhane",
    plateCode: "29",
    region: "Karadeniz",
    description:
      "Gümüşhane, madencilik ve Doğu Karadeniz geçiş ilidir. İzmir yükü Trabzon veya Erzurum aktarması ile iner.",
    popularDistricts: ["Merkez", "Kelkit", "Şiran"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 1250,
    highway: "İzmir–Sivas–Gümüşhane veya Trabzon bağlantısı",
    economy: ["madencilik", "tarim"],
    cargoTypes: ["maden ürünü", "gıda", "inşaat malzemesi"],
    arrivalNotes: "Kelkit ovası ve merkez teslimlerinde kış geçitleri kontrol edilir.",
  },
  {
    slug: "hakkari",
    name: "Hakkari",
    plateCode: "30",
    region: "Doğu Anadolu",
    description:
      "Hakkari, yüksek dağlık sınır ilidir. İzmir’den en uzun hatlardan biri olup proje ve temel ihtiyaç yükü öne çıkar.",
    popularDistricts: ["Merkez", "Yüksekova", "Şemdinli"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 1750,
    highway: "İzmir–Diyarbakır–Van–Hakkari doğu güzergâhı",
    economy: ["ticaret", "tarim"],
    cargoTypes: ["gıda", "inşaat malzemesi", "ticari ürün"],
    arrivalNotes:
      "Yüksekova ve merkez teslimlerinde güvenlik ve hava durumu kaynaklı esnek planlama yapılır.",
  },
  {
    slug: "hatay",
    name: "Hatay",
    plateCode: "31",
    region: "Akdeniz",
    description:
      "Hatay, liman, tarım ve sınır ticaretiyle Akdeniz’in doğu kapısıdır. İzmir hattında gıda, tarım ve yeniden imar yükü taşınır.",
    popularDistricts: ["Antakya", "İskenderun", "Dörtyol", "Reyhanlı"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 1050,
    highway: "İzmir–Adana–İskenderun O-53/D817",
    economy: ["liman", "tarim", "sanayi"],
    cargoTypes: ["liman kargo", "tarım ürünü", "inşaat malzemesi"],
    arrivalNotes:
      "İskenderun liman sahası ve Antakya şehir içi teslimleri ayrı araçla planlanır.",
  },
  {
    slug: "isparta",
    name: "Isparta",
    plateCode: "32",
    region: "Akdeniz",
    description:
      "Isparta, gül, tarım ve Göller Yöresi lojistiğinin durak ilidir. İzmir–Isparta hattında tarım ve üniversite taşımaları öne çıkar.",
    popularDistricts: ["Merkez", "Yalvaç", "Eğirdir"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 370,
    highway: "İzmir–Uşak–Isparta veya Denizli–Isparta D330",
    economy: ["tarim", "ticaret"],
    cargoTypes: ["tarım ürünü", "gıda", "e-ticaret koli"],
    arrivalNotes: "Merkez ve Eğirdir teslimlerinde sezonluk tarım yükü için kapalı kasa tercih edilir.",
  },
  {
    slug: "mersin",
    name: "Mersin",
    plateCode: "33",
    region: "Akdeniz",
    description:
      "Mersin, Türkiye’nin en işlek konteyner limanlarından birine ev sahipliği yapar. İzmir hattında liman, tarım ve serbest bölge yükü birleşir.",
    popularDistricts: ["Yenişehir", "Mezitli", "Tarsus", "Akdeniz"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 850,
    highway: "İzmir–Aydın–Mersin O-31/O-51",
    economy: ["liman", "tarim", "ticaret"],
    cargoTypes: ["konteyner", "narenciye", "serbest bölge paleti"],
    arrivalNotes:
      "Liman saha ve Tarsus OSB teslimlerinde gümrük randevusu ile indirme yapılır.",
  },
  {
    slug: "istanbul",
    name: "İstanbul",
    plateCode: "34",
    region: "Marmara",
    description:
      "İstanbul, Türkiye’nin ticaret, ithalat ve dağıtım merkezidir. İzmir–İstanbul hattı hem O-5 Osmangazi hem parsiyel ambar ağıyla en yoğun rotalardandır.",
    popularDistricts: ["Pendik", "Tuzla", "Hadımköy", "Esenyurt", "Ümraniye", "Ambarlı"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 480,
    highway: "İzmir–O-5 Osmangazi–Gebze / İstanbul çevre yolları",
    economy: ["ticaret", "sanayi", "liman"],
    cargoTypes: ["ithalat paleti", "e-ticaret kargo", "sanayi parçası", "ticari ürün"],
    arrivalNotes:
      "Anadolu yakasında Tuzla-Pendik, Avrupa yakasında Hadımköy-Esenyurt depo teslimleri ayrı slotlanır.",
  },
  {
    slug: "izmir",
    name: "İzmir",
    plateCode: "35",
    region: "Ege",
    description:
      "İzmir, Ege’nin liman, sanayi ve tarım lojistik merkezidir. Aliağa, Çiğli, Kemalpaşa ve Gaziemir çıkışlı yükler Türkiye’nin tüm illerine dağılır.",
    popularDistricts: ["Bornova", "Karşıyaka", "Konak", "Gaziemir", "Kemalpaşa", "Aliağa"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 0,
    highway: "O-30 çevre yolu, O-5 kuzey, O-31 güney ve D300 doğu çıkışları",
    economy: ["liman", "sanayi", "tarim", "ticaret"],
    cargoTypes: ["ihracat yükü", "sanayi paleti", "tarım ürünü", "ticari ürün"],
    arrivalNotes:
      "Aliağa liman, Kemalpaşa OSB, Gaziemir serbest bölge ve Konak ticari teslimleri bölgeye göre ayrılır.",
  },
  {
    slug: "kars",
    name: "Kars",
    plateCode: "36",
    region: "Doğu Anadolu",
    description:
      "Kars, sınır ticareti ve hayvancılık lojistiğinin kuzeydoğu üssüdür. İzmir’den en uzun kara hatlarından biri olarak kış planı ister.",
    popularDistricts: ["Merkez", "Sarıkamış", "Kağızman"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 1600,
    highway: "İzmir–Erzurum–Kars doğu koridoru",
    economy: ["tarim", "ticaret", "turizm"],
    cargoTypes: ["gıda", "yem", "kış tedariki"],
    arrivalNotes: "Sarıkamış ve merkez teslimlerinde kar ve buz için ek süre payı konur.",
  },
  {
    slug: "kastamonu",
    name: "Kastamonu",
    plateCode: "37",
    region: "Karadeniz",
    description:
      "Kastamonu, orman ürünü ve iç Karadeniz ticaretinin durak ilidir. İzmir yükü Ankara üzerinden parsiyel tamamlanır.",
    popularDistricts: ["Merkez", "Tosya", "Taşköprü"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 850,
    highway: "İzmir–Ankara–Kastamonu D765",
    economy: ["tarim", "ticaret"],
    cargoTypes: ["orman ürünü", "gıda", "ticari ürün"],
    arrivalNotes: "Tosya ve merkez teslimlerinde dağ yolu kış şartları kontrol edilir.",
  },
  {
    slug: "kayseri",
    name: "Kayseri",
    plateCode: "38",
    region: "İç Anadolu",
    description:
      "Kayseri, mobilya, tekstil ve Anadolu dağıtımının sanayi merkezidir. İzmir–Kayseri hattında komple kamyon ve parsiyel düzenli çalışır.",
    popularDistricts: ["Kocasinan", "Melikgazi", "Talas", "Hacılar"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 850,
    highway: "İzmir–Aksaray/Konya–Kayseri veya Ankara–Kayseri",
    economy: ["sanayi", "ticaret"],
    cargoTypes: ["mobilya", "tekstil", "çelik eşya"],
    arrivalNotes: "Organize sanayi mobilya tesisleri ve Kocasinan depolarında rampa teslimi yapılır.",
  },
  {
    slug: "kirklareli",
    name: "Kırklareli",
    plateCode: "39",
    region: "Marmara",
    description:
      "Kırklareli, Trakya sanayi ve sınır lojistiğinin durak ilidir. İzmir yükü İstanbul çevreyolu üzerinden iner.",
    popularDistricts: ["Merkez", "Lüleburgaz", "Babaeski"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 580,
    highway: "İzmir–O-5–İstanbul–D100 Kırklareli",
    economy: ["sanayi", "tarim"],
    cargoTypes: ["sanayi paleti", "tarım ürünü", "gıda"],
    arrivalNotes: "Lüleburgaz OSB rampa teslimi ve merkez tarım sahası indirmesi planlanır.",
  },
  {
    slug: "kirsehir",
    name: "Kırşehir",
    plateCode: "40",
    region: "İç Anadolu",
    description:
      "Kırşehir, İç Anadolu’nun tarım ve termal tesis durak ilidir. İzmir’den Ankara veya Aksaray aktarmalı parsiyel bağlanır.",
    popularDistricts: ["Merkez", "Kaman", "Mucur"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 720,
    highway: "İzmir–Ankara–Kırşehir D260",
    economy: ["tarim", "turizm"],
    cargoTypes: ["tarım ürünü", "tesis ekipmanı", "gıda"],
    arrivalNotes: "Merkez ve Kaman teslimlerinde parsiyel ambar aktarması sık kullanılır.",
  },
  {
    slug: "kocaeli",
    name: "Kocaeli",
    plateCode: "41",
    region: "Marmara",
    description:
      "Kocaeli, otomotiv, kimya ve liman sanayisinin kalbidir. İzmir–Kocaeli hattı O-5 üzerinden fabrika teslimli komple yük taşır.",
    popularDistricts: ["Gebze", "İzmit", "Körfez", "Dilovası"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 430,
    highway: "İzmir–O-5 Osmangazi–Gebze/İzmit",
    economy: ["sanayi", "liman"],
    cargoTypes: ["otomotiv", "kimya paleti", "liman konteyneri"],
    arrivalNotes:
      "Gebze ve Dilovası OSB’lerde randevulu saha teslimi ve ADR uygun araç gerekebilir.",
  },
  {
    slug: "konya",
    name: "Konya",
    plateCode: "42",
    region: "İç Anadolu",
    description:
      "Konya, tarım makineleri ve Anadolu lojistiğinin geniş yüzölçümlü merkezidir. İzmir hattında tarım, gıda ve sanayi paleti taşınır.",
    popularDistricts: ["Selçuklu", "Karatay", "Meram", "Ereğli"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 550,
    highway: "İzmir–Uşak–Afyon–Konya D300",
    economy: ["tarim", "sanayi", "ticaret"],
    cargoTypes: ["tarım makinesi", "gıda", "otomotiv yan sanayi"],
    arrivalNotes:
      "Selçuklu OSB ve Karatay depo bölgesinde geniş saha teslimi; Meram’da şehir içi aktarma yapılır.",
  },
  {
    slug: "kutahya",
    name: "Kütahya",
    plateCode: "43",
    region: "Ege",
    description:
      "Kütahya, seramik, termal ve iç Ege sanayisinin durak ilidir. İzmir–Kütahya orta mesafesinde günlük kamyon seferi kurulabilir.",
    popularDistricts: ["Merkez", "Tavşanlı", "Simav", "Gediz"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 320,
    highway: "İzmir–Manisa–Kütahya D240/D615",
    economy: ["sanayi", "madencilik", "turizm"],
    cargoTypes: ["seramik", "maden ürünü", "tesis ekipmanı"],
    arrivalNotes: "Seramik fabrikaları ve Tavşanlı aksında paletli rampa teslimi yapılır.",
  },
  {
    slug: "malatya",
    name: "Malatya",
    plateCode: "44",
    region: "Doğu Anadolu",
    description:
      "Malatya, kayısı ve Doğu Anadolu geçiş lojistiğinin merkez ilidir. İzmir’den gıda, tekstil ve yapı yükü uzun hatta taşınır.",
    popularDistricts: ["Yeşilyurt", "Battalgazi", "Doğanşehir"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 1150,
    highway: "İzmir–Kayseri–Malatya D300 doğu hattı",
    economy: ["tarim", "sanayi", "ticaret"],
    cargoTypes: ["kayısı", "tekstil", "gıda"],
    arrivalNotes: "Yeşilyurt OSB ve Battalgazi depo teslimlerinde sezonluk tarım yükü artar.",
  },
  {
    slug: "manisa",
    name: "Manisa",
    plateCode: "45",
    region: "Ege",
    description:
      "Manisa, İzmir’e komşu beyaz eşya ve tarım sanayisi ilidir. En kısa şehirlerarası hatlardan birinde aynı gün teslim yaygındır.",
    popularDistricts: ["Yunusemre", "Şehzadeler", "Turgutlu", "Akhisar", "Salihli"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 40,
    highway: "İzmir–Manisa D250 / OSB bağlantıları",
    economy: ["sanayi", "tarim"],
    cargoTypes: ["beyaz eşya", "tarım ürünü", "yan sanayi paleti"],
    arrivalNotes:
      "Manisa OSB just-in-time teslimleri ve Turgutlu-Akhisar tarım sahası indirmeleri ayrı planlanır.",
  },
  {
    slug: "kahramanmaras",
    name: "Kahramanmaraş",
    plateCode: "46",
    region: "Akdeniz",
    description:
      "Kahramanmaraş, tekstil ve dondurma/gıda sanayisiyle tanınır. İzmir hattında paletli gıda ve tekstil komple taşınır.",
    popularDistricts: ["Onikişubat", "Dulkadiroğlu", "Elbistan"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 1000,
    highway: "İzmir–Adana–Kahramanmaraş D825 bağlantısı",
    economy: ["sanayi", "tarim"],
    cargoTypes: ["tekstil", "gıda", "inşaat malzemesi"],
    arrivalNotes: "Onikişubat OSB ve Elbistan aksında fabrika rampa teslimi yapılır.",
  },
  {
    slug: "mardin",
    name: "Mardin",
    plateCode: "47",
    region: "Güneydoğu Anadolu",
    description:
      "Mardin, tarım, sınır ticareti ve taş inşaat lojistiğinin Güneydoğu ilidir. İzmir’den uzun mesafe komple kamyon ile bağlanır.",
    popularDistricts: ["Artuklu", "Kızıltepe", "Midyat"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 1450,
    highway: "İzmir–Gaziantep–Şanlıurfa–Mardin D400",
    economy: ["tarim", "ticaret", "turizm"],
    cargoTypes: ["tarım ürünü", "inşaat malzemesi", "gıda"],
    arrivalNotes:
      "Kızıltepe ovası depo teslimi; Artuklu tarihi dokuda kamyonet aktarması gerekir.",
  },
  {
    slug: "mugla",
    name: "Muğla",
    plateCode: "48",
    region: "Ege",
    description:
      "Muğla, Bodrum-Marmaris-Fethiye sahil turizminin il merkezidir. İzmir hattında otel, restoran ve sezonluk ticari ürün yükü öne çıkar.",
    popularDistricts: ["Menteşe", "Bodrum", "Marmaris", "Fethiye", "Milas"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 230,
    highway: "İzmir–Aydın–Milas–Muğla D330",
    economy: ["turizm", "tarim", "ticaret"],
    cargoTypes: ["otel ekipmanı", "mobilya", "gıda", "ticari ürün"],
    arrivalNotes:
      "Menteşe merkez ve Milas havalimanı aksında yaz sezonu randevulu teslim uygulanır.",
  },
  {
    slug: "mus",
    name: "Muş",
    plateCode: "49",
    region: "Doğu Anadolu",
    description:
      "Muş, ova tarımı ve Doğu Anadolu geçişinin durak ilidir. İzmir’den gıda ve yapı malzemesi uzun hatta taşınır.",
    popularDistricts: ["Merkez", "Malazgirt", "Bulanık"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 1450,
    highway: "İzmir–Malatya–Muş karayolu",
    economy: ["tarim", "ticaret"],
    cargoTypes: ["yem", "gıda", "inşaat malzemesi"],
    arrivalNotes: "Merkez ova teslimlerinde kış aylarında ek süre payı konur.",
  },
  {
    slug: "nevsehir",
    name: "Nevşehir",
    plateCode: "50",
    region: "İç Anadolu",
    description:
      "Nevşehir, Kapadokya turizmi ve tarım lojistiğinin durak ilidir. İzmir hattında otel tedariki ve şarap/gıda yükü taşınır.",
    popularDistricts: ["Merkez", "Ürgüp", "Avanos"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 780,
    highway: "İzmir–Aksaray–Nevşehir D300/D765",
    economy: ["turizm", "tarim"],
    cargoTypes: ["otel tedariki", "gıda", "ticari ürün"],
    arrivalNotes:
      "Ürgüp-Avanos otel teslimlerinde dar cadde nedeniyle kamyonet aktarması yapılır.",
  },
  {
    slug: "nigde",
    name: "Niğde",
    plateCode: "51",
    region: "İç Anadolu",
    description:
      "Niğde, patates ve tarım lojistiğinin İç Anadolu durak ilidir. İzmir’den tarım girdisi ve gıda paleti taşınır.",
    popularDistricts: ["Merkez", "Bor", "Ulukışla"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 750,
    highway: "İzmir–Konya/Aksaray–Niğde",
    economy: ["tarim", "ticaret"],
    cargoTypes: ["patates", "tarım girdisi", "gıda"],
    arrivalNotes: "Bor OSB ve merkez tarım hallerinde sahah teslimi planlanır.",
  },
  {
    slug: "ordu",
    name: "Ordu",
    plateCode: "52",
    region: "Karadeniz",
    description:
      "Ordu, fındık ve sahil ticaretiyle Karadeniz’in üretim ilidir. İzmir yükü Samsun aktarmalı sahil hattıyla iner.",
    popularDistricts: ["Altınordu", "Ünye", "Fatsa"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 1100,
    highway: "İzmir–Ankara–Samsun–Ordu D010",
    economy: ["tarim", "ticaret"],
    cargoTypes: ["fındık", "gıda", "ticari ürün"],
    arrivalNotes: "Ünye-Fatsa sahil teslimlerinde dar virajlar için kamyon boyu seçilir.",
  },
  {
    slug: "rize",
    name: "Rize",
    plateCode: "53",
    region: "Karadeniz",
    description:
      "Rize, çay tarımı ve Doğu Karadeniz sahil lojistiğinin merkezidir. İzmir’den uzun hatlarda gıda ve tesis ekipmanı taşınır.",
    popularDistricts: ["Merkez", "Çayeli", "Ardeşen"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 1300,
    highway: "İzmir–Samsun–Trabzon–Rize sahil yolu",
    economy: ["tarim", "ticaret"],
    cargoTypes: ["çay", "gıda", "tesis ekipmanı"],
    arrivalNotes: "Sahil D010 ve vadi yollarında küçük kamyon teslimi tercih edilir.",
  },
  {
    slug: "sakarya",
    name: "Sakarya",
    plateCode: "54",
    region: "Marmara",
    description:
      "Sakarya, otomotiv ve tarım sanayisinin Marmara durak ilidir. İzmir–O-5 hattında fabrika teslimli yükler öne çıkar.",
    popularDistricts: ["Adapazarı", "Serdivan", "Hendek", "Akyazı"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 450,
    highway: "İzmir–O-5–Sakarya/Akyazı",
    economy: ["sanayi", "tarim"],
    cargoTypes: ["otomotiv", "tarım ürünü", "paletli sanayi yükü"],
    arrivalNotes: "Hendek-Akyazı OSB rampa teslimi ve Adapazarı şehir içi aktarma planlanır.",
  },
  {
    slug: "samsun",
    name: "Samsun",
    plateCode: "55",
    region: "Karadeniz",
    description:
      "Samsun, Karadeniz’in liman ve dağıtım merkezidir. İzmir hattında tarım, sanayi ve liman kargo birleşir.",
    popularDistricts: ["İlkadım", "Atakum", "Canik", "Tekkeköy"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 1000,
    highway: "İzmir–Ankara–Samsun D795/D010",
    economy: ["liman", "tarim", "sanayi"],
    cargoTypes: ["liman kargo", "tarım ürünü", "sanayi paleti"],
    arrivalNotes: "Tekkeköy OSB ve liman sahası teslimleri randevulu yapılır.",
  },
  {
    slug: "siirt",
    name: "Siirt",
    plateCode: "56",
    region: "Güneydoğu Anadolu",
    description:
      "Siirt, tarım ve enerji sahası lojistiğinin Güneydoğu ilidir. İzmir’den uzun mesafe komple taşıma ile bağlanır.",
    popularDistricts: ["Merkez", "Kurtalan", "Pervari"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 1550,
    highway: "İzmir–Diyarbakır–Siirt karayolu",
    economy: ["tarim", "enerji"],
    cargoTypes: ["gıda", "inşaat malzemesi", "enerji saha ekipmanı"],
    arrivalNotes: "Kurtalan ve merkez teslimlerinde saha yolu uygunluğu önceden kontrol edilir.",
  },
  {
    slug: "sinop",
    name: "Sinop",
    plateCode: "57",
    region: "Karadeniz",
    description:
      "Sinop, sahil turizmi ve balıkçılık lojistiğinin uç Karadeniz ilidir. İzmir yükü Kastamonu/Samsun aktarmasıyla iner.",
    popularDistricts: ["Merkez", "Boyabat", "Gerze"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 1050,
    highway: "İzmir–Ankara–Kastamonu–Sinop",
    economy: ["turizm", "tarim"],
    cargoTypes: ["gıda", "turizm tedariki", "ticari ürün"],
    arrivalNotes: "Boyabat iç kesim ve merkez sahil teslimleri ayrı güzergâhla planlanır.",
  },
  {
    slug: "sivas",
    name: "Sivas",
    plateCode: "58",
    region: "İç Anadolu",
    description:
      "Sivas, demiryolu kavşağı ve İç Anadolu-Doğu geçiş ilidir. İzmir’den gıda, demir-çelik yan sanayi ve ticari ürün taşınır.",
    popularDistricts: ["Merkez", "Şarkışla", "Yıldızeli"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 1000,
    highway: "İzmir–Ankara–Yozgat–Sivas veya Kayseri–Sivas",
    economy: ["sanayi", "ticaret"],
    cargoTypes: ["demir-çelik", "gıda", "ticari ürün"],
    arrivalNotes: "Organize sanayi rampa teslimi ve kış aylarında geçit kontrolü yapılır.",
  },
  {
    slug: "tekirdag",
    name: "Tekirdağ",
    plateCode: "59",
    region: "Marmara",
    description:
      "Tekirdağ, Trakya sanayi, tarım ve liman lojistiğinin durak ilidir. İzmir–O-5 hattı Çorlu-Çerkezköy fabrikalarına iner.",
    popularDistricts: ["Süleymanpaşa", "Çorlu", "Çerkezköy", "Kapaklı"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 450,
    highway: "İzmir–O-5–İstanbul–Çorlu/Çerkezköy",
    economy: ["sanayi", "tarim", "liman"],
    cargoTypes: ["tekstil", "sanayi paleti", "tarım ürünü"],
    arrivalNotes:
      "Çerkezköy OSB randevulu teslim ve Süleymanpaşa liman aksı ayrı planlanır.",
  },
  {
    slug: "tokat",
    name: "Tokat",
    plateCode: "60",
    region: "Karadeniz",
    description:
      "Tokat, tarım ve gıda işlemenin iç Karadeniz durak ilidir. İzmir’den Amasya/Tokat koridoruyla parsiyel bağlanır.",
    popularDistricts: ["Merkez", "Turhal", "Niksar", "Erbaa"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 1000,
    highway: "İzmir–Ankara–Tokat D180",
    economy: ["tarim", "ticaret"],
    cargoTypes: ["gıda", "tarım ürünü", "ticari ürün"],
    arrivalNotes: "Turhal ve Erbaa tarım teslimlerinde kapalı kasa tercih edilir.",
  },
  {
    slug: "trabzon",
    name: "Trabzon",
    plateCode: "61",
    region: "Karadeniz",
    description:
      "Trabzon, Doğu Karadeniz’in ticaret, liman ve hava kargo üssüdür. İzmir hattında gıda, inşaat ve sınır ticareti yükü taşınır.",
    popularDistricts: ["Ortahisar", "Akçaabat", "Yomra"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 1250,
    highway: "İzmir–Samsun–Trabzon D010 sahil koridoru",
    economy: ["ticaret", "liman", "turizm"],
    cargoTypes: ["liman kargo", "gıda", "inşaat malzemesi"],
    arrivalNotes: "Ortahisar depo ve liman sahası teslimlerinde virajlı sahil yolu dikkate alınır.",
  },
  {
    slug: "tunceli",
    name: "Tunceli",
    plateCode: "62",
    region: "Doğu Anadolu",
    description:
      "Tunceli, dağlık Doğu Anadolu coğrafyasında düşük hacimli ama planlı taşıma ister. İzmir’den proje ve temel ihtiyaç yükü gelir.",
    popularDistricts: ["Merkez", "Pertek", "Çemişgezek"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 1300,
    highway: "İzmir–Elazığ–Tunceli karayolu",
    economy: ["tarim", "enerji"],
    cargoTypes: ["gıda", "inşaat malzemesi", "ticari ürün"],
    arrivalNotes: "Vadi yollarında kamyonet veya küçük kamyon aktarması gerekebilir.",
  },
  {
    slug: "sanliurfa",
    name: "Şanlıurfa",
    plateCode: "63",
    region: "Güneydoğu Anadolu",
    description:
      "Şanlıurfa, tarım, tekstil ve Güneydoğu ticaretinin geniş yüzölçümlü merkezidir. İzmir hattında tarım girdisi ve gıda komple taşınır.",
    popularDistricts: ["Eyyübiye", "Haliliye", "Karaköprü", "Siverek"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 1250,
    highway: "İzmir–Gaziantep–Şanlıurfa O-52/D400",
    economy: ["tarim", "ticaret", "sanayi"],
    cargoTypes: ["tarım girdisi", "tekstil", "gıda"],
    arrivalNotes:
      "Organize sanayi ve Karaköprü depo bölgesinde rampa teslimi; Siverek için ek mesafe eklenir.",
  },
  {
    slug: "usak",
    name: "Uşak",
    plateCode: "64",
    region: "Ege",
    description:
      "Uşak, battaniye, deri ve tekstil sanayisinin İzmir’e yakın durak ilidir. Kısa-orta mesafede günlük sefer kurulabilir.",
    popularDistricts: ["Merkez", "Banaz", "Eşme"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 210,
    highway: "İzmir–Manisa–Uşak D300",
    economy: ["sanayi", "tarim"],
    cargoTypes: ["tekstil", "deri", "paletli ticari yük"],
    arrivalNotes: "Organize sanayi tekstil tesislerine paletli rampa teslimi yapılır.",
  },
  {
    slug: "van",
    name: "Van",
    plateCode: "65",
    region: "Doğu Anadolu",
    description:
      "Van, Van Gölü çevresinin ticaret ve tarım üssüdür. İzmir–Van hattı uzun mesafe komple TIR ve kış planlı seferlerle çalışır.",
    popularDistricts: ["İpekyolu", "Tuşba", "Edremit", "Erciş"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 1650,
    highway: "İzmir–Malatya–Bitlis–Van veya Güney Güneydoğu koridoru",
    economy: ["ticaret", "tarim", "turizm"],
    cargoTypes: ["gıda", "inşaat malzemesi", "ticari ürün", "tarım ürünü"],
    arrivalNotes:
      "İpekyolu ticaret bölgesi ve Tuşba depolarında indirme; kışın Tendürek/Bitlis geçitleri izlenir.",
  },
  {
    slug: "yozgat",
    name: "Yozgat",
    plateCode: "66",
    region: "İç Anadolu",
    description:
      "Yozgat, İç Anadolu tarım ve geçiş lojistiğinin durak ilidir. İzmir–Ankara sonrası parsiyel hatlarla tamamlanır.",
    popularDistricts: ["Merkez", "Sorgun", "Yerköy"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 850,
    highway: "İzmir–Ankara–Yozgat D200",
    economy: ["tarim", "ticaret"],
    cargoTypes: ["yem", "gıda", "inşaat malzemesi"],
    arrivalNotes: "Sorgun ve Yerköy aksında tarım sahası teslimi planlanır.",
  },
  {
    slug: "zonguldak",
    name: "Zonguldak",
    plateCode: "67",
    region: "Karadeniz",
    description:
      "Zonguldak, liman ve ağır sanayi mirasıyla Batı Karadeniz’in sanayi ilidir. İzmir’den proje ve paletli sanayi yükü gelir.",
    popularDistricts: ["Merkez", "Ereğli", "Çaycuma"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 650,
    highway: "İzmir–O-5–Bolu–Zonguldak veya Karabük bağlantısı",
    economy: ["sanayi", "liman", "enerji"],
    cargoTypes: ["sanayi paleti", "liman kargo", "proje kargo"],
    arrivalNotes: "Ereğli liman/sanayi sahası ve merkez teslimleri ayrı araç tipiyle yapılır.",
  },
  {
    slug: "aksaray",
    name: "Aksaray",
    plateCode: "68",
    region: "İç Anadolu",
    description:
      "Aksaray, otoyol kavşağı ve tarım-sanayi lojistiğinin İç Anadolu durak ilidir. İzmir–Aksaray hattı Kapadokya ve Konya bağlantısını taşır.",
    popularDistricts: ["Merkez", "Ortaköy", "Gülağaç"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 680,
    highway: "İzmir–Afyon–Aksaray D300 / O-21 bağlantısı",
    economy: ["tarim", "sanayi"],
    cargoTypes: ["tarım ürünü", "otomotiv yan sanayi", "gıda"],
    arrivalNotes: "Organize sanayi rampa teslimi ve otoyol kenarı depo indirmesi yapılır.",
  },
  {
    slug: "bayburt",
    name: "Bayburt",
    plateCode: "69",
    region: "Karadeniz",
    description:
      "Bayburt, Erzurum-Trabzon geçişindeki düşük hacimli taşıma ilidir. İzmir yükü Erzurum aktarmalı tamamlanır.",
    popularDistricts: ["Merkez", "Aydıntepe", "Demirözü"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 1350,
    highway: "İzmir–Erzurum–Bayburt veya Gümüşhane bağlantısı",
    economy: ["tarim", "ticaret"],
    cargoTypes: ["gıda", "inşaat malzemesi", "ticari ürün"],
    arrivalNotes: "Merkez teslimlerinde kış geçitleri ve gündüz varış tercih edilir.",
  },
  {
    slug: "karaman",
    name: "Karaman",
    plateCode: "70",
    region: "İç Anadolu",
    description:
      "Karaman, bisküvi-gıda sanayisi ve tarım lojistiğinin durak ilidir. İzmir–Konya hattının uzantısı olarak çalışır.",
    popularDistricts: ["Merkez", "Ermenek", "Ayrancı"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 650,
    highway: "İzmir–Konya–Karaman D715",
    economy: ["sanayi", "tarim"],
    cargoTypes: ["gıda", "bisküvi paleti", "tarım ürünü"],
    arrivalNotes: "Gıda fabrikalarına hijyen kurallı rampa teslimi yapılır.",
  },
  {
    slug: "kirikkale",
    name: "Kırıkkale",
    plateCode: "71",
    region: "İç Anadolu",
    description:
      "Kırıkkale, silah-savunma ve ağır sanayi mirasıyla Ankara’nın doğu sanayi ilidir. İzmir yükü Ankara üzerinden iner.",
    popularDistricts: ["Merkez", "Yahşihan", "Keskin"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 650,
    highway: "İzmir–Ankara–Kırıkkale D200",
    economy: ["sanayi", "ticaret"],
    cargoTypes: ["sanayi paleti", "metal ürün", "ticari ürün"],
    arrivalNotes: "Yahşihan OSB rampa teslimi ve merkez şehir içi aktarma planlanır.",
  },
  {
    slug: "batman",
    name: "Batman",
    plateCode: "72",
    region: "Güneydoğu Anadolu",
    description:
      "Batman, petrol ve enerji lojistiğinin Güneydoğu durak ilidir. İzmir’den saha ekipmanı ve gıda uzun hatta taşınır.",
    popularDistricts: ["Merkez", "Kozluk", "Beşiri"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 1450,
    highway: "İzmir–Diyarbakır–Batman karayolu",
    economy: ["enerji", "ticaret"],
    cargoTypes: ["enerji saha ekipmanı", "gıda", "inşaat malzemesi"],
    arrivalNotes: "Rafineri çevresi saha teslimlerinde izin ve randevu gerekir.",
  },
  {
    slug: "sirnak",
    name: "Şırnak",
    plateCode: "73",
    region: "Güneydoğu Anadolu",
    description:
      "Şırnak, sınır ticareti ve enerji sahası lojistiğinin uç ilidir. İzmir’den uzun mesafe komple kamyon ile temel yük taşınır.",
    popularDistricts: ["Merkez", "Cizre", "Silopi"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 1600,
    highway: "İzmir–Diyarbakır–Şırnak D400",
    economy: ["ticaret", "enerji"],
    cargoTypes: ["gıda", "inşaat malzemesi", "ticari mal"],
    arrivalNotes: "Cizre-Silopi ticaret teslimlerinde güzergâh ve belge kontrolü yapılır.",
  },
  {
    slug: "bartin",
    name: "Bartın",
    plateCode: "74",
    region: "Karadeniz",
    description:
      "Bartın, Batı Karadeniz sahil ve liman lojistiğinin durak ilidir. İzmir yükü Zonguldak/Karabük üzerinden iner.",
    popularDistricts: ["Merkez", "Amasra", "Ulus"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 720,
    highway: "İzmir–Bolu–Bartın veya Karabük bağlantısı",
    economy: ["liman", "turizm", "tarim"],
    cargoTypes: ["liman kargo", "turizm tedariki", "gıda"],
    arrivalNotes: "Amasra sahil teslimlerinde küçük araç; merkezde kamyon indirme yapılır.",
  },
  {
    slug: "ardahan",
    name: "Ardahan",
    plateCode: "75",
    region: "Doğu Anadolu",
    description:
      "Ardahan, yüksek yayla hayvancılığı ve sınır ilidir. İzmir’den kış planlı uzun hatlarla gıda ve yem taşınır.",
    popularDistricts: ["Merkez", "Göle", "Hanak"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 1650,
    highway: "İzmir–Erzurum–Kars–Ardahan",
    economy: ["tarim", "ticaret"],
    cargoTypes: ["yem", "gıda", "ticari ürün"],
    arrivalNotes: "Yayla ikliminde kış lastiği ve gündüz teslim penceresi uygulanır.",
  },
  {
    slug: "igdir",
    name: "Iğdır",
    plateCode: "76",
    region: "Doğu Anadolu",
    description:
      "Iğdır, Doğu Anadolu’nun tarım ovası ve sınır kapısı lojistiğinin uç ilidir. Aralık, Karakoyunlu, Tuzluca ve Merkez yükleme/teslim noktalarıyla Türkiye’nin farklı şehirlerine eşya ve ticari yük taşınır.",
    popularDistricts: ["Merkez", "Tuzluca", "Aralık"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 1650,
    highway: "Ağrı–Iğdır ova koridoru ve sınır kapısı bağlantıları",
    economy: ["tarim", "ticaret"],
    cargoTypes: ["tarım ürünü", "gıda", "ticari mal"],
    arrivalNotes: "Ova tarım teslimleri ve sınır ticareti depoları ayrı planlanır.",
  },
  {
    slug: "yalova",
    name: "Yalova",
    plateCode: "77",
    region: "Marmara",
    description:
      "Yalova, gemi yan sanayi, termal turizm ve İstanbul komşu lojistiğinin kompakt ilidir. İzmir–O-5 hattında kısa sürede iner.",
    popularDistricts: ["Merkez", "Çınarcık", "Altınova", "Termal"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 380,
    highway: "İzmir–O-5 Osmangazi–Yalova",
    economy: ["sanayi", "turizm"],
    cargoTypes: ["gemi aksamı", "tesis ekipmanı", "ticari ürün"],
    arrivalNotes: "Altınova tersane sahası ve termal otel teslimleri ayrı araçla yapılır.",
  },
  {
    slug: "karabuk",
    name: "Karabük",
    plateCode: "78",
    region: "Karadeniz",
    description:
      "Karabük, demir-çelik ve Safranbolu turizminin durak ilidir. İzmir’den paletli sanayi ve otel tedariki taşınır.",
    popularDistricts: ["Merkez", "Safranbolu", "Yenice"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 680,
    highway: "İzmir–Bolu–Karabük D750",
    economy: ["sanayi", "turizm"],
    cargoTypes: ["çelik ürün", "sanayi paleti", "otel tedariki"],
    arrivalNotes:
      "Kardemir çevresi saha teslimi; Safranbolu’da dar sokak kamyonet aktarması gerekir.",
  },
  {
    slug: "kilis",
    name: "Kilis",
    plateCode: "79",
    region: "Güneydoğu Anadolu",
    description:
      "Kilis, zeytin, tarım ve sınır ticaretiyle Gaziantep’in komşu ilidir. İzmir yükü Antep üzerinden kısa ek mesafeyle iner.",
    popularDistricts: ["Merkez", "Musabeyli", "Elbeyli"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 1150,
    highway: "İzmir–Gaziantep–Kilis D850",
    economy: ["tarim", "ticaret"],
    cargoTypes: ["zeytin", "gıda", "ticari mal"],
    arrivalNotes: "Merkez depo teslimi ve sınır aksı ticari yükü belge kontrolüyle alınır.",
  },
  {
    slug: "osmaniye",
    name: "Osmaniye",
    plateCode: "80",
    region: "Akdeniz",
    description:
      "Osmaniye, Çukurova sanayi ve tarım geçişinin durak ilidir. İzmir–Adana otoyolu üzerinde çelik ve tarım yükü iner.",
    popularDistricts: ["Merkez", "Kadirli", "Düziçi"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 980,
    highway: "İzmir–Adana–Osmaniye O-52",
    economy: ["sanayi", "tarim"],
    cargoTypes: ["çelik", "tarım ürünü", "gıda"],
    arrivalNotes: "Organize sanayi rampa teslimi ve Kadirli tarım aksı ayrı planlanır.",
  },
  {
    slug: "duzce",
    name: "Düzce",
    plateCode: "81",
    region: "Karadeniz",
    description:
      "Düzce, O-4 üzerindeki orman ürünü, gıda ve lojistik mola ilidir. İzmir–O-5/O-4 hattında hızlı teslim yapılabilir.",
    popularDistricts: ["Merkez", "Akçakoca", "Gölyaka"],
    type: "city",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 530,
    highway: "İzmir–O-5–O-4 Düzce geçişi",
    economy: ["sanayi", "tarim", "ticaret"],
    cargoTypes: ["orman ürünü", "gıda", "paletli ticari yük"],
    arrivalNotes: "Otoyol kenarı depo teslimi ve Akçakoca sahil dağıtımı ayrı araçla yapılır.",
  },
];

/**
 * Extra district endpoints. New districts must start as indexable: false
 * and only become route-indexable after the quality gate has unique data,
 * real coverage, media, and metadata. Do not bulk-enable thousands of pages.
 */
const extraDestinations: Location[] = [
  {
    slug: "bodrum",
    name: "Bodrum",
    plateCode: "48",
    region: "Ege",
    description:
      "Bodrum, marina, otel ve yazlık konut lojistiğinin Ege yarımada üssüdür. İzmir–Bodrum hattında sezonluk ticari ürün ve otel tedariki yoğundur.",
    popularDistricts: ["Merkez", "Yalıkavak", "Turgutreis", "Bitez", "Ortakent"],
    type: "district",
    parentSlug: "mugla",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 240,
    highway: "İzmir–Aydın–Milas–Bodrum D330",
    economy: ["turizm", "ticaret"],
    cargoTypes: ["sezonluk ticari ürün", "otel ekipmanı", "restoran tedariki", "mobilya"],
    arrivalNotes:
      "Merkez ve Yalıkavak’ta yazın trafik ve site izni; kamyonet veya küçük kamyon teslimi yaygındır.",
  },
  {
    slug: "marmaris",
    name: "Marmaris",
    plateCode: "48",
    region: "Ege",
    description:
      "Marmaris, yat limanı ve turizm tedarikinin güney Ege durak noktasıdır. İzmir’den otel, tekne ekipmanı ve sezonluk ev yükü gelir.",
    popularDistricts: ["Merkez", "İçmeler", "Armutalan"],
    type: "district",
    parentSlug: "mugla",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 280,
    highway: "İzmir–Aydın–Muğla–Marmaris D400",
    economy: ["turizm", "ticaret"],
    cargoTypes: ["otel tedariki", "yat ekipmanı", "ticari ürün"],
    arrivalNotes: "Dar sahil yollarında kamyonet aktarması ve marina randevusu gerekir.",
  },
  {
    slug: "fethiye",
    name: "Fethiye",
    plateCode: "48",
    region: "Ege",
    description:
      "Fethiye, tarım, turizm ve yayla-sahil lojistiğinin Muğla ilçesidir. İzmir hattında sera ürünü ve otel yükü birlikte akar.",
    popularDistricts: ["Merkez", "Ölüdeniz", "Çalış", "Seki"],
    type: "district",
    parentSlug: "mugla",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 330,
    highway: "İzmir–Aydın–Muğla–Fethiye D400",
    economy: ["turizm", "tarim"],
    cargoTypes: ["sera ürünü", "otel tedariki", "ticari ürün"],
    arrivalNotes: "Ölüdeniz-Hisarönü dar yollarında küçük araç; merkezde kamyon indirme yapılır.",
  },
  {
    slug: "kusadasi",
    name: "Kuşadası",
    plateCode: "09",
    region: "Ege",
    description:
      "Kuşadası, kruvaziyer limanı ve yazlık konut lojistiğinin Aydın ilçesidir. İzmir’den kısa mesafede aynı gün teslim mümkündür.",
    popularDistricts: ["Merkez", "Davutlar", "Güzelçamlı"],
    type: "district",
    parentSlug: "aydin",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 90,
    highway: "İzmir–Selçuk–Kuşadası D515 / O-31 bağlantısı",
    economy: ["turizm", "ticaret"],
    cargoTypes: ["sezonluk ticari ürün", "otel tedariki", "perakende mal"],
    arrivalNotes: "Liman ve site teslimlerinde yaz trafiği için sabah penceresi tercih edilir.",
  },
  {
    slug: "cesme",
    name: "Çeşme",
    plateCode: "35",
    region: "Ege",
    description:
      "Çeşme, İzmir’in yarımada turizm ve marina ilçesidir. Alaçatı-Çeşme hattında yazlık taşıma ve restoran tedariki yoğundur.",
    popularDistricts: ["Merkez", "Alaçatı", "Ilıca", "Dalyan"],
    type: "district",
    parentSlug: "izmir",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 90,
    highway: "İzmir–Çeşme O-32 otoyolu",
    economy: ["turizm", "ticaret"],
    cargoTypes: ["sezonluk ticari ürün", "restoran tedariki", "mobilya"],
    arrivalNotes: "Alaçatı taş sokaklarda kamyonet zorunlu olabilir; O-32 üzerinden hızlı çıkış yapılır.",
  },
  {
    slug: "alanya",
    name: "Alanya",
    plateCode: "07",
    region: "Akdeniz",
    description:
      "Alanya, turizm ve tarım ihracatının Doğu Antalya üssüdür. İzmir hattında otel, mobilya ve sera ürünü uzun sahil koridorunda taşınır.",
    popularDistricts: ["Merkez", "Mahmutlar", "Kestel", "Oba"],
    type: "district",
    parentSlug: "antalya",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 580,
    highway: "İzmir–Antalya–Alanya D400 sahil yolu",
    economy: ["turizm", "tarim"],
    cargoTypes: ["otel ekipmanı", "mobilya", "sera ürünü"],
    arrivalNotes: "Mahmutlar-Oba site teslimlerinde asansör randevusu ve yaz trafiği planlanır.",
  },
  {
    slug: "didim",
    name: "Didim",
    plateCode: "09",
    region: "Ege",
    description:
      "Didim, yazlık konut ve turizm lojistiğinin Aydın sahil ilçesidir. İzmir’den Söke üzerinden kısa-orta mesafede taşınır.",
    popularDistricts: ["Merkez", "Altınkum", "Akbük"],
    type: "district",
    parentSlug: "aydin",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 160,
    highway: "İzmir–Söke–Didim D525",
    economy: ["turizm", "ticaret"],
    cargoTypes: ["sezonluk ticari ürün", "inşaat malzemesi", "mobilya"],
    arrivalNotes: "Altınkum site teslimlerinde yazın sabah saati ve kamyonet tercih edilir.",
  },
  {
    slug: "gebze",
    name: "Gebze",
    plateCode: "41",
    region: "Marmara",
    description:
      "Gebze, Kocaeli’nin sanayi ve lojistik yoğun ilçesidir. Otomotiv, kimya ve depo çıkışlı komple yükler O-5 üzerinden Anadolu ve Ege hatlarına bağlanır.",
    popularDistricts: ["Gebze OSB", "Dilovası", "Şekerpınar", "Çayırova"],
    type: "district",
    parentSlug: "kocaeli",
    provinceSlug: "kocaeli",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 440,
    highway: "O-5 Osmangazi–Gebze / D100",
    economy: ["sanayi", "liman", "ticaret"],
    cargoTypes: ["otomotiv parçası", "kimya paleti", "depo paleti"],
    arrivalNotes: "Gebze ve Dilovası OSB teslimlerinde randevu, saha girişi ve forklift ihtiyacı netleştirilir.",
    industrialAreas: ["Gebze OSB", "Dilovası OSB"],
    logisticsTier: 9,
    commercialTier: 8,
  },
  {
    slug: "tuzla",
    name: "Tuzla",
    plateCode: "34",
    region: "Marmara",
    description:
      "Tuzla, İstanbul Anadolu yakasında tersane, OSB ve depo lojistiğinin durak noktasıdır. Pendik–Gebze aksında paletli ticari yük ve komple araç teslimi sıktır.",
    popularDistricts: ["Tuzla OSB", "Aydınlı", "İçmeler", "Tepeören"],
    type: "district",
    parentSlug: "istanbul",
    provinceSlug: "istanbul",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 470,
    highway: "O-5 Osmangazi–Pendik/Tuzla",
    economy: ["sanayi", "liman", "ticaret"],
    cargoTypes: ["sanayi paleti", "tersane malzemesi", "depo kargo"],
    arrivalNotes: "Tuzla OSB ve Aydınlı depo teslimlerinde rampa saati ve site girişi ayrı planlanır.",
    industrialAreas: ["Tuzla OSB", "Aydınlı"],
    logisticsTier: 9,
    commercialTier: 8,
  },
  {
    slug: "bornova",
    name: "Bornova",
    plateCode: "35",
    region: "Ege",
    description:
      "Bornova, İzmir’in doğu çıkışında üniversite, ticaret ve Işıkkent depo aksının durak ilçesidir. İç Anadolu ve Marmara hatlarında sık yükleme noktasıdır.",
    popularDistricts: ["Işıkkent", "Kazımdirik", "Altındağ", "Pınarbaşı"],
    type: "district",
    parentSlug: "izmir",
    provinceSlug: "izmir",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 12,
    highway: "İzmir doğu çıkışı / Ankara asfaltı – Bornova",
    economy: ["ticaret", "sanayi"],
    cargoTypes: ["depo paleti", "ticari mal", "ticari ürün"],
    arrivalNotes: "Işıkkent ve Pınarbaşı çevresinde tır parkı, depo rampası ve doğu istikameti yüklemesi planlanır.",
    industrialAreas: ["Işıkkent", "Pınarbaşı"],
    logisticsTier: 8,
    commercialTier: 7,
  },
  {
    slug: "kemalpasa",
    name: "Kemalpaşa",
    plateCode: "35",
    region: "Ege",
    description:
      "Kemalpaşa, İzmir’in en güçlü organize sanayi bölgelerinden birine ev sahipliği yapar. Fabrika çıkışlı komple yükler buradan Marmara ve İç Anadolu’ya kalkar.",
    popularDistricts: ["Kemalpaşa OSB", "Ulucak", "Armutlu", "Yukarıkızılca"],
    type: "district",
    parentSlug: "izmir",
    provinceSlug: "izmir",
    routeEndpoint: true,
    indexable: true,
    distanceFromIzmirKm: 28,
    highway: "İzmir–Kemalpaşa OSB / Ankara asfaltı",
    economy: ["sanayi", "ticaret"],
    cargoTypes: ["fabrika paleti", "makine", "hammadde"],
    arrivalNotes: "Kemalpaşa OSB’de rampa, forklift ve saha teslimi ile fabrika yüklemesi yapılır.",
    industrialAreas: ["Kemalpaşa OSB"],
    logisticsTier: 9,
    commercialTier: 8,
  },
];

export const locations: Location[] = [...cities, ...extraDestinations];

const locationBySlug = new Map(locations.map((item) => [item.slug, item]));

export function getLocation(slug: string): Location | undefined {
  return locationBySlug.get(slug);
}

export function getHub(): Location {
  const hub = getLocation(HUB_SLUG);
  if (!hub) {
    throw new Error("İzmir konum kaydı bulunamadı.");
  }
  return hub;
}

export function getRouteEndpoints(): Location[] {
  return locations.filter((item) => item.routeEndpoint);
}

export function getCities(): Location[] {
  return locations.filter((item) => item.type === "city");
}

export function involvesIzmir(from: Location, to: Location): boolean {
  return from.slug === HUB_SLUG || to.slug === HUB_SLUG;
}

export function provinceSlugOf(location: Location): string {
  if (location.type === "city") return location.slug;
  return location.provinceSlug ?? location.parentSlug ?? location.slug;
}

/** Original İzmir catalog district endpoints (pre Turkey-wide districts). */
export const LEGACY_DISTRICT_ENDPOINTS = [
  "bodrum",
  "marmaris",
  "fethiye",
  "kusadasi",
  "cesme",
  "alanya",
  "didim",
] as const;

/** Nested canonical for leftover top-level district hubs. */
export function legacyDistrictCanonicalPath(slug: string): string | null {
  const location = getLocation(slug);
  if (!location || location.type !== "district") return null;
  const province = location.parentSlug ?? location.provinceSlug;
  if (!province) return null;
  return `/${province}/${location.slug}-nakliyat`;
}

export function isLegacyIzmirPair(from: Location, to: Location): boolean {
  if (!involvesIzmir(from, to) || from.slug === to.slug) return false;
  const other = from.slug === HUB_SLUG ? to : from;
  if (other.type === "city") return true;
  return (LEGACY_DISTRICT_ENDPOINTS as readonly string[]).includes(other.slug);
}

export function getIzmirDistrict(slug: string): IzmirDistrict | undefined {
  return izmirDistricts.find((item) => item.slug === slug);
}
