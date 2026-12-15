import { adSlots } from "@/data/ads";

type Props = {
  /** Key in data/ads.ts */
  slot: string;
  label?: string;
};

/**
 * Ad slot. Renders nothing at all while the ad id for this slot is empty,
 * so no empty box and no script is shipped to the page.
 */
export function AdSlot({ slot }: Props) {
  const adId = adSlots[slot];
  if (!adId || adId.trim() === "") return null;

  return (
    <aside className="ad-slot" data-ad-slot={slot} data-ad-id={adId} aria-label="مساحة إعلانية">
      {/* Ad code goes here once a real ad id is set in data/ads.ts */}
      <div id={adId} />
    </aside>
  );
}
