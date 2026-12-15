import type { ReactNode } from "react";
import type { Country } from "@/lib/site";

/** One piece of a guide section. */
export type GuideBlock =
  | { kind: "p"; text: string }
  | { kind: "bullets"; items: string[] }
  | { kind: "table"; head: string[]; rows: string[][]; note?: string }
  | { kind: "note"; text: string }
  | { kind: "links"; items: { href: string; label: string }[] }
  | { kind: "node"; node: ReactNode };

export type GuideSection = {
  heading?: string;
  blocks: GuideBlock[];
};

export type GuideOffer = {
  key: string;
  country: Country;
  label: string;
  productName?: string;
  variant?: "primary" | "ghost";
};

export type GuidePage = {
  /** Path without leading or trailing slash, e.g. "gold/abu-dhabi". */
  path: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  h1: string;
  badge?: string;
  lede: string;
  /** Shown as an honest timestamp chip, e.g. the gold snapshot time. */
  updatedLabel?: string;
  crumbs: { label: string; href?: string }[];
  sections: GuideSection[];
  faqs: { q: string; a: string }[];
  offers: GuideOffer[];
  related: { href: string; label: string }[];
  adSlot?: string;
  adAfterSection?: number;
  /** Extra JSON-LD blocks (Product, ItemList, HowTo...). Article and FAQ are added automatically. */
  jsonLd?: object[];
};

export const p = (text: string): GuideBlock => ({ kind: "p", text });
export const bullets = (items: string[]): GuideBlock => ({ kind: "bullets", items });
export const table = (head: string[], rows: string[][], note?: string): GuideBlock => ({
  kind: "table",
  head,
  rows,
  note,
});
export const note = (text: string): GuideBlock => ({ kind: "note", text });
export const links = (items: { href: string; label: string }[]): GuideBlock => ({
  kind: "links",
  items,
});
export const node = (n: ReactNode): GuideBlock => ({ kind: "node", node: n });
