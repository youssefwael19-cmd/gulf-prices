export const SITE = {
  name: "أسعار الخليج",
  nameLatin: "Gulf Prices",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://gulf-prices.vercel.app",
  locale: "ar_AE",
  email: "youssefwael19@gmail.com",
  tagline: "أسعار الذهب والهواتف والأجهزة في الإمارات والسعودية",
  description:
    "أسعار الذهب اليوم بالدرهم والريال، وأسعار الهواتف والأجهزة المنزلية في الإمارات والسعودية. أرقام حقيقية مع المصدر وتاريخ التحديث.",
};

export type Country = "uae" | "ksa";

export const COUNTRIES: Record<
  Country,
  { name: string; short: string; currency: string; currencyLabel: string; flag: string; city: string }
> = {
  uae: {
    name: "الإمارات العربية المتحدة",
    short: "الإمارات",
    currency: "AED",
    currencyLabel: "د.إ",
    flag: "🇦🇪",
    city: "دبي",
  },
  ksa: {
    name: "المملكة العربية السعودية",
    short: "السعودية",
    currency: "SAR",
    currencyLabel: "ر.س",
    flag: "🇸🇦",
    city: "الرياض",
  },
};
