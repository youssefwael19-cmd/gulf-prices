import type { GuidePage } from "./types";
import { goldCityPages } from "./gold-cities";
import { goldToolPages } from "./gold-tools";
import { phonePages } from "./phones";
import { comparePages } from "./compare";
import { applianceGuidePages } from "./appliances";

/** Every topic page in one list. The catch-all route and the sitemap read from here. */
export const guidePages: GuidePage[] = [
  ...goldCityPages,
  ...goldToolPages,
  ...phonePages,
  ...comparePages,
  ...applianceGuidePages,
];

export function getGuidePage(slug: string[]): GuidePage | null {
  const path = slug.join("/");
  return guidePages.find((g) => g.path === path) ?? null;
}
