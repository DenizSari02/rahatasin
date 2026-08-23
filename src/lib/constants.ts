export const HUB_SLUG = "izmir";

export const moveTypes = [
  "Evden eve nakliyat",
  "Parça eşya taşıma",
  "Öğrenci eşyası taşıma",
  "Ofis taşıma",
] as const;

export const homeTypes = ["1+0", "1+1", "2+1", "3+1", "4+1", "Villa"] as const;

export const floorOptions = ["Zemin", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10+"] as const;

export const elevatorOptions = ["Var", "Yok", "Bilmiyorum"] as const;

export const needOptions = ["Evet, ihtiyacım olabilir", "Hayır", "Bilmiyorum"] as const;

/** @deprecated Use moveTypes. Kept as alias for household move categories. */
export const cargoTypes = moveTypes;

export type LocationOption = {
  id: string;
  slug: string;
  name: string;
  kind?: "city" | "district";
  provinceSlug?: string;
  provinceName?: string;
  search?: string;
};
