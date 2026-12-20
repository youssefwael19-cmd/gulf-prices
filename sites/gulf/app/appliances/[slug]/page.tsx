import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { pageMetadata, productJsonLd, faqJsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { AdSlot } from "@/components/ad-slot";
import { JsonLd } from "@/components/json-ld";
import { OfferLink } from "@/components/offer-link";
import { applianceCategories, getAppliancePage, formatPrice, formatCheckedDate } from "@/data/prices";
import { productMedia } from "@/data/product-images";
import { COUNTRIES } from "@/lib/site";

export function generateStaticParams() {
  return applianceCategories.flatMap((c) => [{ slug: `${c.slug}-uae` }, { slug: `${c.slug}-saudi` }]);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getAppliancePage(slug);
  if (!page) return {};
  const c = COUNTRIES[page.country];
  const priceText = page.price ? `${formatPrice(page.price)} في ${page.price.shop}` : "سعر مرصود";
  return pageMetadata({
    title: `سعر ${page.category.name} في ${c.short} اليوم — ${priceText}`,
    description: `سعر ${page.category.name} (${page.category.tracked}) في ${c.short}: ${priceText}. المصدر وموديل الجهاز ويوم الرصد، مع نصائح الشراء.`,
    path: `/appliances/${slug}/`,
    keywords: [`سعر ${page.category.name}`, `${page.category.short} ${c.short}`, "أسعار الأجهزة المنزلية"],
  });
}

export default async function AppliancePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = getAppliancePage(slug);
  if (!page) notFound();
  const { category, country, price } = page;
  const c = COUNTRIES[country];
  const otherCountry = country === "uae" ? "ksa" : "uae";
  const otherPrice = otherCountry === "uae" ? category.uae : category.ksa;

  const faqs = [
    {
      q: `كم سعر ${category.name} في ${c.short} اليوم؟`,
      a: price
        ? `${formatPrice(price)} في ${price.shop}${price.note ? ` (${price.note})` : ""}، آخر رصد ${formatCheckedDate(price.checkedAt)}.`
        : "لم نجد سعرًا موثوقًا في آخر رصد.",
    },
    {
      q: `ما الحجم الذي ترصده الصفحة؟`,
      a: `${category.tracked}. نثبّت الحجم حتى تكون المقارنة عادلة.`,
    },
    {
      q: `هل السعر في ${COUNTRIES[otherCountry].short} أقل؟`,
      a: otherPrice
        ? `سعر ${COUNTRIES[otherCountry].short} هو ${formatPrice(otherPrice)} في ${otherPrice.shop}. الفرق قد يكون بسبب الضريبة أو العرض أو الموديل.`
        : "لم نجد سعرًا موثوقًا في البلد الآخر في آخر رصد.",
    },
  ];

  return (
    <>
      <JsonLd
        data={[
          ...(price
            ? [
                productJsonLd({
                  name: `${category.name} — ${price.note ?? category.tracked}`,
                  description: category.intro,
                  path: `/appliances/${slug}/`,
                  price: price.price,
                  currency: price.currency,
                  seller: price.shop,
                  url: price.url,
                  image: productMedia(price.url).image,
                  brand: productMedia(price.url).brand,
                }),
              ]
            : []),
          faqJsonLd(faqs),
        ]}
      />
      <div className="wrap">
        <Breadcrumbs items={[{ label: "الأجهزة", href: "/appliances/" }, { label: `${category.name} — ${c.short}` }]} />
        <div className="page-head">
          <span className="badge">{category.tracked}</span>
          <h1>سعر {category.name} في {c.short}</h1>
          <p className="lede">{category.intro}</p>
        </div>

        <div className="card price-card">
          <div className="row">
            <span>أقل سعر رصدناه</span>
            <span className="amount">{price ? formatPrice(price) : "—"}</span>
          </div>
          <div className="row">
            <span>المتجر</span>
            <span>{price?.shop ?? "—"}</span>
          </div>
          <div className="row">
            <span>الموديل</span>
            <span className="small">{price?.note ?? category.tracked}</span>
          </div>
          {price && (
            <div className="source">
              المصدر:{" "}
              <a href={price.url} target="_blank" rel="nofollow noopener">
                {price.shop}
              </a>
              <br />
              يوم الرصد: {formatCheckedDate(price.checkedAt)} — قد يتغير السعر في المتجر.
            </div>
          )}
        </div>

        <OfferLink
          offerKey={slug}
          country={country}
          label="اشتري الآن"
          productName={category.name}
        />

        <AdSlot slot="applianceDetail" />

        <h2>السعر في البلد الآخر</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>البلد</th>
                <th>المتجر</th>
                <th className="num">السعر</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{c.short}</td>
                <td>{price?.shop ?? "—"}</td>
                <td className="num">{price ? formatPrice(price) : "—"}</td>
              </tr>
              <tr>
                <td>
                  <Link href={`/appliances/${category.slug}-${otherCountry === "uae" ? "uae" : "saudi"}/`}>
                    {COUNTRIES[otherCountry].short}
                  </Link>
                </td>
                <td>{otherPrice?.shop ?? "—"}</td>
                <td className="num">{otherPrice ? formatPrice(otherPrice) : "—"}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="small">
          الأسعار بعملة كل بلد، وليست محوَّلة. قد تختلف الأحجام بين البلدين، والموديل مذكور
          في كل صف.
        </p>

        <h2>قبل أن تشتري</h2>
        <ul className="bullets">
          {category.tips.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>

        <h2>أسئلة شائعة</h2>
        {faqs.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}

        <h2>أجهزة أخرى</h2>
        <div className="chip-row">
          {applianceCategories
            .filter((x) => x.slug !== category.slug)
            .map((x) => (
              <Link
                className="chip"
                key={x.slug}
                href={`/appliances/${x.slug}-${country === "uae" ? "uae" : "saudi"}/`}
              >
                {x.name}
              </Link>
            ))}
          <Link className="chip" href="/appliances/">كل الأجهزة</Link>
        </div>
      </div>
    </>
  );
}
