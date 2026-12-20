import type { Metadata } from "next";
import { SITE } from "./site";

type SeoInput = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  type?: "website" | "article";
  publishedTime?: string;
};

export function pageMetadata({
  title,
  description,
  path,
  keywords,
  type = "article",
  publishedTime = "2026-12-13T08:00:00+04:00",
}: SeoInput): Metadata {
  const url = `${SITE.url}${path}`;
  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: url,
      languages: { ar: url, "x-default": url },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE.name,
      locale: "ar_AE",
      type,
      ...(type === "article" ? { publishedTime, modifiedTime: new Date().toISOString() } : {}),
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
  };
}

export function articleJsonLd(input: {
  title: string;
  description: string;
  path: string;
  published?: string;
  modified?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: input.title,
    description: input.description,
    inLanguage: "ar",
    mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE.url}${input.path}` },
    datePublished: input.published ?? "2026-12-13T08:00:00+04:00",
    dateModified: input.modified ?? new Date().toISOString(),
    author: { "@type": "Organization", name: SITE.name, url: SITE.url },
    publisher: { "@type": "Organization", name: SITE.name, url: SITE.url },
  };
}

export function productJsonLd(input: {
  name: string;
  description: string;
  path: string;
  price: number;
  currency: "AED" | "SAR";
  seller: string;
  url: string;
  image: string;
  brand?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: input.name,
    description: input.description,
    image: [input.image],
    brand: input.brand ? { "@type": "Brand", name: input.brand } : undefined,
    offers: {
      "@type": "Offer",
      price: input.price,
      priceCurrency: input.currency,
      availability: "https://schema.org/InStock",
      seller: { "@type": "Organization", name: input.seller },
      url: input.url,
    },
  };
}

export function faqJsonLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    })),
  };
}
