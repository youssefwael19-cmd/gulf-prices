import goldData from "@/data/gold-live.json";

export const OUNCE_GRAMS = 31.1034768;

export const KARATS = [
  { karat: 24, purity: 0.999, label: "عيار 24" },
  { karat: 22, purity: 0.9167, label: "عيار 22" },
  { karat: 21, purity: 0.875, label: "عيار 21" },
  { karat: 18, purity: 0.75, label: "عيار 18" },
  { karat: 14, purity: 0.5833, label: "عيار 14" },
  { karat: 12, purity: 0.5, label: "عيار 12" },
] as const;

export type KaratValue = (typeof KARATS)[number]["karat"];

export const gold = goldData;

/** Gold spot value of one gram of pure gold, in USD. */
export const usdPerGram24 = goldData.usdPerOunce / OUNCE_GRAMS;

export function fxRate(country: "uae" | "ksa"): number {
  return country === "uae" ? goldData.aed : goldData.sar;
}

/** Spot value per gram for a karat, in AED or SAR. */
export function gramPrice(karat: number, country: "uae" | "ksa"): number {
  const purity = KARATS.find((k) => k.karat === karat)?.purity ?? 1;
  return usdPerGram24 * purity * fxRate(country);
}

export function kiloPrice(karat: number, country: "uae" | "ksa"): number {
  return gramPrice(karat, country) * 1000;
}

const money = new Intl.NumberFormat("en-AE", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const moneyRound = new Intl.NumberFormat("en-AE", {
  maximumFractionDigits: 0,
});

export function formatMoney(value: number, country: "uae" | "ksa"): string {
  const unit = country === "uae" ? "د.إ" : "ر.س";
  return `${money.format(value)} ${unit}`;
}

export function formatMoneyRound(value: number, country: "uae" | "ksa"): string {
  const unit = country === "uae" ? "د.إ" : "ر.س";
  return `${moneyRound.format(value)} ${unit}`;
}

export function formatPlain(value: number): string {
  return money.format(value);
}

export const goldTime = new Intl.DateTimeFormat("ar-AE-u-nu-latn", {
  dateStyle: "long",
  timeStyle: "short",
  timeZone: "Asia/Dubai",
}).format(new Date(goldData.goldUpdatedAt));

export const fxTime = new Intl.DateTimeFormat("ar-AE-u-nu-latn", {
  dateStyle: "long",
  timeStyle: "short",
  timeZone: "UTC",
}).format(new Date(goldData.fxUpdatedAt));

export const buildTime = new Intl.DateTimeFormat("ar-AE-u-nu-latn", {
  dateStyle: "long",
  timeStyle: "short",
  timeZone: "Asia/Dubai",
}).format(new Date());
