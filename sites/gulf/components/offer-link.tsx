import { getOfferUrl, isPlaceholder, type Country } from "@/data/offers";

type Props = {
  /** Key in data/offers.ts */
  offerKey: string;
  country: Country;
  label?: string;
  productName?: string;
  variant?: "primary" | "ghost";
};

/**
 * The one outbound buy button. The URL comes only from data/offers.ts.
 * While the entry is a PLACEHOLDER_ value the button shows but does not link.
 */
export function OfferLink({
  offerKey,
  country,
  label = "اشتري الآن",
  productName,
  variant = "primary",
}: Props) {
  const url = getOfferUrl(offerKey, country);
  const placeholder = isPlaceholder(url);
  const shopName = country === "uae" ? "نون الإمارات" : "نون السعودية";

  const className = `offer-link offer-link--${variant}${placeholder ? " is-placeholder" : ""}`;

  if (placeholder) {
    return (
      <span className="offer-wrap">
        <span className={className} aria-disabled="true" title="الرابط لم يُضف بعد">
          <span>{label}</span>
          <span className="offer-shop">{shopName}</span>
        </span>
        <span className="offer-note">الرابط قيد الإضافة — نعرض المتجر بدون رابط بعد.</span>
      </span>
    );
  }

  return (
    <span className="offer-wrap">
      <a
        className={className}
        href={url}
        target="_blank"
        rel="sponsored nofollow noopener"
        aria-label={`${label}${productName ? ` — ${productName}` : ""} من ${shopName}`}
      >
        <span>{label}</span>
        <span className="offer-shop">{shopName}</span>
      </a>
      <span className="offer-note">رابط تابع معلَّم. السعر عند المتجر.</span>
    </span>
  );
}
