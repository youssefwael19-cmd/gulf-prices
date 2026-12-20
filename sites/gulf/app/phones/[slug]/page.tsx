import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { pageMetadata, productJsonLd, faqJsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { AdSlot } from "@/components/ad-slot";
import { JsonLd } from "@/components/json-ld";
import { OfferLink } from "@/components/offer-link";
import { phones, getPhone, formatPrice, formatCheckedDate } from "@/data/prices";
import { productMedia } from "@/data/product-images";

export function generateStaticParams() {
  return phones.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const phone = getPhone(slug);
  if (!phone) return {};
  const priceText = [
    phone.uae ? `الإمارات ${formatPrice(phone.uae)}` : null,
    phone.ksa ? `السعودية ${formatPrice(phone.ksa)}` : null,
  ]
    .filter(Boolean)
    .join(" — ");

  return pageMetadata({
    title: `سعر ${phone.name} ${phone.storage} في الإمارات والسعودية`,
    description: `${priceText}. سعر ${phone.name} من متاجر الخليج، مع المتجر والمصدر وتاريخ الرصد ومقارنة البلدين.`,
    path: `/phones/${phone.slug}/`,
    keywords: [`سعر ${phone.name}`, `${phone.name} الإمارات`, `${phone.name} السعودية`],
  });
}

export default async function PhonePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const phone = getPhone(slug);
  if (!phone) notFound();

  const cheapest =
    phone.uae && phone.ksa
      ? phone.uae.price < phone.ksa.price
        ? "الإمارات"
        : phone.ksa.price < phone.uae.price
          ? "السعودية"
          : "متقارب في البلدين"
      : phone.uae
        ? "الإمارات"
        : "السعودية";

  const faqs = [
    {
      q: `كم سعر ${phone.name} في الإمارات؟`,
      a: phone.uae
        ? `${formatPrice(phone.uae)} في ${phone.uae.shop}، آخر رصد ${formatCheckedDate(phone.uae.checkedAt)}.`
        : "لم نجد سعرًا موثوقًا في آخر رصد.",
    },
    {
      q: `كم سعر ${phone.name} في السعودية؟`,
      a: phone.ksa
        ? `${formatPrice(phone.ksa)} في ${phone.ksa.shop}، آخر رصد ${formatCheckedDate(phone.ksa.checkedAt)}.`
        : "لم نجد سعرًا موثوقًا في آخر رصد.",
    },
    {
      q: "هل هذا أرخص سعر في السوق؟",
      a: "هذا هو أرخص سعر من متجر كبير رصدناه في ذلك اليوم. قد يوجد عرض مؤقت أو سعر أقل في متجر آخر. قارن قبل الشراء.",
    },
  ];

  const productLd = [phone.uae, phone.ksa]
    .filter(Boolean)
    .map((p) =>
      productJsonLd({
        name: `${phone.name} ${phone.storage}`,
        description: phone.intro,
        path: `/phones/${phone.slug}/`,
        price: p!.price,
        currency: p!.currency,
        seller: p!.shop,
        url: p!.url,
        image: productMedia(p!.url).image,
        brand: phone.brand,
      })
    );

  return (
    <>
      <JsonLd data={[...productLd, faqJsonLd(faqs)]} />
      <div className="wrap">
        <Breadcrumbs items={[{ label: "الهواتف", href: "/phones/" }, { label: phone.name }]} />
        <div className="page-head">
          <span className="badge">{phone.brand} — {phone.storage}</span>
          <h1>سعر {phone.name} في الإمارات والسعودية</h1>
          <p className="lede">{phone.intro}</p>
        </div>

        <div className="card price-card">
          <h2 className="mt-0" style={{ marginTop: 0 }}>السعر المرصود</h2>

          {phone.uae ? (
            <div className="row">
              <span>الإمارات — {phone.uae.shop}{phone.uae.note ? ` (${phone.uae.note})` : ""}</span>
              <span className="amount">{formatPrice(phone.uae)}</span>
            </div>
          ) : (
            <div className="row">
              <span>الإمارات</span>
              <span className="small">لم نجد سعرًا موثوقًا</span>
            </div>
          )}

          {phone.ksa ? (
            <div className="row">
              <span>السعودية — {phone.ksa.shop}{phone.ksa.note ? ` (${phone.ksa.note})` : ""}</span>
              <span className="amount">{formatPrice(phone.ksa)}</span>
            </div>
          ) : (
            <div className="row">
              <span>السعودية</span>
              <span className="small">لم نجد سعرًا موثوقًا</span>
            </div>
          )}

          <p className="small" style={{ marginBottom: 4 }}>
            أرخص سعر رصدناه: {cheapest}. الأسعار لنسخة {phone.storage}.
          </p>

          <div className="source">
            المصادر:{" "}
            {phone.uae && (
              <a href={phone.uae.url} target="_blank" rel="nofollow noopener">
                {phone.uae.shop} (الإمارات)
              </a>
            )}
            {phone.uae && phone.ksa && " · "}
            {phone.ksa && (
              <a href={phone.ksa.url} target="_blank" rel="nofollow noopener">
                {phone.ksa.shop} (السعودية)
              </a>
            )}
            <br />
            يوم الرصد: {formatCheckedDate(phone.uae?.checkedAt ?? phone.ksa?.checkedAt ?? "2026-12-13")} — قد يتغير السعر في المتجر.
          </div>
        </div>

        <OfferLink offerKey={phone.slug} country="uae" label="اشتري الآن — الإمارات" productName={phone.name} />
        <OfferLink
          offerKey={phone.slug}
          country="ksa"
          label="اشتري الآن — السعودية"
          productName={phone.name}
          variant="ghost"
        />

        <AdSlot slot="phoneDetail" />

        <h2>المواصفات المهمة</h2>
        <ul className="bullets">
          {phone.specs.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>

        <h2>مقارنة البلدين</h2>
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
                <td>الإمارات</td>
                <td>{phone.uae?.shop ?? "—"}</td>
                <td className="num">{phone.uae ? formatPrice(phone.uae) : "—"}</td>
              </tr>
              <tr>
                <td>السعودية</td>
                <td>{phone.ksa?.shop ?? "—"}</td>
                <td className="num">{phone.ksa ? formatPrice(phone.ksa) : "—"}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="small">
          الأسعار بعملة كل بلد، وليست محوَّلة. الضريبة تختلف: 5% في الإمارات و15% في
          السعودية.
        </p>

        <h2>أسئلة شائعة</h2>
        {faqs.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}

        <h2>هواتف أخرى</h2>
        <div className="chip-row">
          {phones
            .filter((p) => p.slug !== phone.slug)
            .map((p) => (
              <Link className="chip" key={p.slug} href={`/phones/${p.slug}/`}>
                {p.name}
              </Link>
            ))}
          <Link className="chip" href="/phones/">كل الهواتف</Link>
        </div>
      </div>
    </>
  );
}
