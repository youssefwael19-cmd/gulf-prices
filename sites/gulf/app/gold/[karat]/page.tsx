import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { pageMetadata, articleJsonLd, faqJsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { GoldGramTable } from "@/components/gold-table";
import { GoldSourceNote } from "@/components/source-note";
import { JsonLd } from "@/components/json-ld";
import { OfferLink } from "@/components/offer-link";
import { AdSlot } from "@/components/ad-slot";
import {
  KARATS,
  formatMoney,
  formatMoneyRound,
  gramPrice,
  kiloPrice,
  goldTime,
} from "@/lib/gold";
import { COUNTRIES, type Country } from "@/lib/site";

const PAGE_KARATS = [24, 22, 21, 18] as const;

export function generateStaticParams() {
  return PAGE_KARATS.flatMap((k) => [
    { karat: `${k}-karat-uae` },
    { karat: `${k}-karat-saudi` },
  ]);
}

function parseSlug(slug: string) {
  const m = slug.match(/^(\d{2})-karat-(uae|saudi)$/);
  if (!m) return null;
  const karat = Number(m[1]);
  if (!PAGE_KARATS.includes(karat as (typeof PAGE_KARATS)[number])) return null;
  const country: Country = m[2] === "uae" ? "uae" : "ksa";
  return { karat, country };
}

const text: Record<number, { title: string; about: string }> = {
  24: {
    title: "ذهب 24",
    about:
      "عيار 24 هو الذهب الخالص تقريبًا، ونقاؤه 99.9%. لونه أصفر قوي وهو طري، لذلك يُستخدم في السبائك والجنيهات أكثر من المجوهرات اليومية.",
  },
  22: {
    title: "ذهب 22",
    about:
      "عيار 22 نقاؤه 91.67%. يُستخدم في السبائك والمشغولات الخليجية التقليدية، وهو الخيار الأشهر للادخار في الهند وباكستان والخليج.",
  },
  21: {
    title: "ذهب 21",
    about:
      "عيار 21 نقاؤه 87.5%. منتشر جدًا في السعودية ومصر للأساور والسلاسل، لأن الصلابة أعلى من عيار 24 والسعر أقل.",
  },
  18: {
    title: "ذهب 18",
    about:
      "عيار 18 نقاؤه 75%. لونه أفتح وأصلب، ويُستخدم في المجوهرات اليومية والخواتم والأطقم ذات الأحجار الكريمة.",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ karat: string }>;
}): Promise<Metadata> {
  const { karat: slug } = await params;
  const parsed = parseSlug(slug);
  if (!parsed) return {};
  const { karat, country } = parsed;
  const c = COUNTRIES[country];
  const price = formatMoney(gramPrice(karat, country), country);
  const title = `سعر جرام الذهب عيار ${karat} اليوم في ${c.short} — ${price}`;
  const description = `سعر جرام الذهب عيار ${karat} اليوم في ${c.short}: ${price} للجرام، وسعر الكيلو ${formatMoneyRound(
    kiloPrice(karat, country),
    country
  )}. السعر محسوب من الأونصة العالمية بتاريخ ${goldTime}، مع شرح النقاء والمصنعية.`;

  return pageMetadata({
    title,
    description,
    path: `/gold/${slug}/`,
    keywords: [
      `سعر الذهب عيار ${karat}`,
      `ذهب ${karat} ${c.short}`,
      `جرام ذهب ${karat}`,
      "سعر الذهب اليوم",
    ],
  });
}

export default async function KaratPage({ params }: { params: Promise<{ karat: string }> }) {
  const { karat: slug } = await params;
  const parsed = parseSlug(slug);
  if (!parsed) notFound();
  const { karat, country } = parsed;
  const c = COUNTRIES[country];
  const info = text[karat];
  const price = gramPrice(karat, country);
  const other: Country = country === "uae" ? "ksa" : "uae";

  const faqs = [
    {
      q: `كم سعر جرام الذهب عيار ${karat} اليوم في ${c.short}؟`,
      a: `قيمة المعدن الخام ${formatMoney(price, country)} للجرام، محسوبة من سعر الأونصة العالمي عند ${goldTime}. سعر المحل يزيد عليها مصنعية وضريبة.`,
    },
    {
      q: `كم سعر كيلو الذهب عيار ${karat} في ${c.short}؟`,
      a: `الكيلو يعادل 1000 جرام، أي نحو ${formatMoneyRound(kiloPrice(karat, country), country)} بسعر المعدن الخام.`,
    },
    {
      q: `هل عيار ${karat} مناسب للاستثمار؟`,
      a:
        karat >= 21
          ? "نعم، العيارات الأعلى أقرب إلى سعر المعدن، وفرق المصنعية عليها أقل عند البيع."
          : "العيارات 18 و14 مناسبة للاستخدام، لكن المصنعية عليها نسبة أكبر، وقد تخسر أكثر عند إعادة البيع.",
    },
  ];

  return (
    <>
      <JsonLd
        data={[articleJsonLd({ title: `سعر ذهب عيار ${karat} في ${c.short}`, description: `سعر الجرام والكيلو لعيار ${karat} في ${c.short}.`, path: `/gold/${slug}/` }), faqJsonLd(faqs)]}
      />
      <div className="wrap">
        <Breadcrumbs items={[{ label: "الذهب", href: "/gold/" }, { label: `عيار ${karat} — ${c.short}` }]} />
        <div className="page-head">
          <h1>سعر جرام الذهب عيار {karat} اليوم في {c.short}</h1>
          <p className="lede">
            السعر بال{c.currency === "AED" ? "درهم الإماراتي" : "ريال سعودي"}، محسوبًا من سعر
            الأونصة العالمي. آخر تحديث للذهب: {goldTime} بتوقيت دبي.
          </p>
        </div>

        <div className="card price-hero">
          <div className="hero-price">
            <span className="label">سعر الجرام — عيار {karat}</span>
            <span className="value">{formatMoney(price, country)}</span>
          </div>
          <div className="hero-price" style={{ marginTop: 10 }}>
            <span className="label">سعر الكيلو — عيار {karat}</span>
            <span className="value">{formatMoneyRound(kiloPrice(karat, country), country)}</span>
          </div>
        </div>

        <p>{info.about}</p>

        <h2>سعر عيار {karat} في {c.short} مقابل {COUNTRIES[other].short}</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>البلد</th>
                <th className="num">سعر الجرام</th>
                <th className="num">سعر الكيلو</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{c.short}</td>
                <td className="num">{formatMoney(price, country)}</td>
                <td className="num">{formatMoneyRound(kiloPrice(karat, country), country)}</td>
              </tr>
              <tr>
                <td>
                  <Link href={`/gold/${karat}-karat-${other === "uae" ? "uae" : "saudi"}/`}>
                    {COUNTRIES[other].short}
                  </Link>
                </td>
                <td className="num">{formatMoney(gramPrice(karat, other), other)}</td>
                <td className="num">{formatMoneyRound(kiloPrice(karat, other), other)}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <GoldSourceNote />

        <h2>ما الذي يزيد على هذا السعر عند الشراء؟</h2>
        <ul className="bullets">
          <li>المصنعية: أجر الصياغة، ويختلف بحسب التصميم والمحل.</li>
          <li>ربح التاجر.</li>
          <li>
            ضريبة القيمة المضافة على المجوهرات:{" "}
            {country === "uae" ? "5% في الإمارات" : "15% في السعودية"}. السبائك الاستثمارية
            غالبًا معفاة، تحقق من المحل.
          </li>
        </ul>
        <p>
          اقرأ <Link href="/gold/making-charges/">صفحة المصنعية</Link> لتعرف كيف تتفاوض على
          السعر النهائي.
        </p>

        <AdSlot slot="goldPage" />

        <h2>جدول العيارات كاملًا في {c.short}</h2>
        <GoldGramTable country={country} karats={KARATS} />

        <h2>أسئلة شائعة</h2>
        {faqs.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}

        <h2>صفحات قريبة</h2>
        <div className="chip-row">
          {PAGE_KARATS.filter((k) => k !== karat).map((k) => (
            <Link className="chip" key={k} href={`/gold/${k}-karat-${country === "uae" ? "uae" : "saudi"}/`}>
              عيار {k} — {c.short}
            </Link>
          ))}
          <Link className="chip" href={`/gold/${karat}-karat-${other === "uae" ? "uae" : "saudi"}/`}>
            عيار {karat} — {COUNTRIES[other].short}
          </Link>
          <Link className="chip" href="/gold/sell-gold/">بيع الذهب</Link>
        </div>

        <OfferLink
          offerKey={country === "uae" ? "gold-uae" : "gold-saudi"}
          country={country}
          label="اعرف سعر الذهب"
          productName={`ذهب عيار ${karat}`}
        />
      </div>
    </>
  );
}
