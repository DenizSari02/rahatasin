export const HUB_SLUG = "izmir";

export const cargoTypes = [
  "Paletli ürün",
  "Koli / paketli ürün",
  "Makine / ekipman",
  "Mobilya / ticari ürün",
  "Yapı / sanayi malzemesi",
  "Diğer",
] as const;

export const vehiclePreferences = [
  "Bilmiyorum / belirtmek istemiyorum",
  "Kamyonet",
  "Kamyon",
  "Tır",
  "Diğer",
] as const;

export const loadingMethods = [
  "Hazır / rampadan",
  "Forklift",
  "Manuel",
  "Diğer / bilmiyorum",
] as const;

export type LocationOption = {
  id: string;
  slug: string;
  name: string;
  kind?: "city" | "district";
  provinceSlug?: string;
  provinceName?: string;
  search?: string;
};
