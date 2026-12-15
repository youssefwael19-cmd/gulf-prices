// One file, one line per product, for the affiliate links.
// All links point to the noon affiliate programme (campaign CMP2ce0b63a6a1anoon,
// affiliate AFF72beba73c930). noon pays UAE and Saudi traffic only.
//
// Each link is a noon SEARCH link, so the reader lands on the right product even
// when stock or the exact model page changes. The four tracking parameters are
// added by `noonSearch` and are on every link.
//
// To change a product, edit only its search words in the line below.

export type Country = "uae" | "ksa";

const UTM =
  "utm_source=C1000264L&utm_medium=AFF72beba73c930&utm_campaign=CMP2ce0b63a6a1anoon&adjust_deeplink_js=1";

/** noon search link, UAE pages use uae-en and Saudi pages use saudi-en. */
function noonSearch(country: Country, query: string): string {
  const host = country === "uae" ? "https://www.noon.com/uae-en" : "https://www.noon.com/saudi-en";
  return `${host}/search/?q=${encodeURIComponent(query)}&${UTM}`;
}

/** One product = one search query per country (the same words in both). */
function pair(query: string): Record<Country, string> {
  return { uae: noonSearch("uae", query), ksa: noonSearch("ksa", query) };
}

export const offerLinks: Record<string, Record<Country, string>> = {
  // ---- Phones ----
  "iphone-16": pair("iphone 16 128gb"),
  "iphone-16-pro-max": pair("iphone 16 pro max 256gb"),
  "galaxy-s25": pair("samsung galaxy s25 256gb"),
  "galaxy-a56": pair("samsung galaxy a56 128gb"),
  "redmi-note-14-pro": pair("xiaomi redmi note 14 pro 256gb"),
  "honor-x9c": pair("honor x9c 256gb"),
  "realme-14-pro": pair("realme 14 pro 256gb"),

  // ---- Appliances ----
  "fridge-uae": pair("refrigerator 500 liter"),
  "washer-uae": pair("washing machine 8kg front load"),
  "ac-uae": pair("split air conditioner 1.5 ton"),
  "tv-uae": pair("smart tv 55 inch 4k"),
  "microwave-uae": pair("microwave oven 20 liter"),
  "oven-uae": pair("built in electric oven 60 cm"),
  "water-heater-uae": pair("electric water heater 50 liter"),
  "vacuum-uae": pair("vacuum cleaner 1800w"),

  // The Saudi pages reuse the same search words, on the saudi-en domain.
  "fridge-saudi": pair("refrigerator 500 liter"),
  "washer-saudi": pair("washing machine 8kg front load"),
  "ac-saudi": pair("split air conditioner 1.5 ton"),
  "tv-saudi": pair("smart tv 55 inch 4k"),
  "microwave-saudi": pair("microwave oven 20 liter"),
  "oven-saudi": pair("built in electric oven 60 cm"),
  "water-heater-saudi": pair("electric water heater 50 liter"),
  "vacuum-saudi": pair("vacuum cleaner 1800w"),

  // ---- Gold ----
  "gold-uae": pair("gold"),
  "gold-saudi": pair("gold"),
  "gold-tola": pair("gold tola"),

  // ---- More phones ----
  "iphone-17": pair("iphone 17"),
  "galaxy-s26": pair("samsung galaxy s26"),
  "xiaomi-phones": pair("xiaomi phone"),
  "oppo-phones": pair("oppo phone"),
  "vivo-phones": pair("vivo phone"),
  "nothing-phones": pair("nothing phone"),
  "cheapest-phones": pair("smartphone"),

  // ---- Home and guides ----
  "laptop": pair("laptop"),
  "smartwatch": pair("smartwatch"),
};

export function isPlaceholder(url: string | undefined): boolean {
  return !url || url.trim() === "" || url.trim().startsWith("PLACEHOLDER_");
}

export function getOfferUrl(key: string, country: Country): string | undefined {
  return offerLinks[key]?.[country];
}
