import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata, articleJsonLd, faqJsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { GoldGramTable } from "@/components/gold-table";
import { GoldSourceNote } from "@/components/source-note";
import { JsonLd } from "@/components/json-ld";
import { OfferLink } from "@/components/offer-link";
import { formatMoney, gramPrice, goldTime } from "@/lib/gold";

export const metadata: Metadata = pageMetadata({
  title: "سعر الذهب في الرياض اليوم بالريال — عيار 24 و22 و21 و18",
  description:
    "سعر جرام الذهب اليوم في الرياض بالريال السعودي لكل عيار، مع شرح السوق السعودي وضريبة القيمة المضافة والمصنعية وكيف تقارن قبل الشراء.",
  path: "/gold/riyadh/",
  keywords: ["سعر الذهب في الرياض", "ذهب السعودية اليوم", "سعر الجرام الرياض", "ذهب عيار 21 الرياض"],
});

const faqs = [
  {
    q: "ما سعر الذهب في الرياض اليوم؟",
    a: "سعر المعدن الخام يظهر في الجدول أعلاه بالريال السعودي. المحل يضيف المصنعية والربح وضريبة القيمة المضافة على المجوهرات.",
  },
  {
    q: "ما الضريبة على الذهب في السعودية؟",
    a: "ضريبة القيمة المضافة 15% على المجوهرات. الذهب الاستثماري بالشروط النظامية قد يكون معفى. اسأل البائع عن وضع القطعة قبل الشراء.",
  },
  {
    q: "أي عيار يشتري أهل السعودية؟",
    a: "عيار 21 و22 الأكثر انتشارًا في الأساور والسلاسل، وعيار 24 للسبائك والادخار، وعيار 18 للقطع اليومية والأطقم.",
  },
];

export default function RiyadhGoldPage() {
  return (
    <>
      <JsonLd
        data={[
          articleJsonLd({
            title: "سعر الذهب في الرياض اليوم",
            description: "سعر جرام الذهب في الرياض بكل العيارات بالريال السعودي.",
            path: "/gold/riyadh/",
          }),
          faqJsonLd(faqs),
        ]}
      />
      <div className="wrap">
        <Breadcrumbs items={[{ label: "الذهب", href: "/gold/" }, { label: "الرياض" }]} />
        <div className="page-head">
          <h1>سعر الذهب في الرياض اليوم</h1>
          <p className="lede">
            سعر المعدن الخام بالريال السعودي لكل عيار. آخر تحديث: {goldTime} بتوقيت دبي.
          </p>
        </div>

        <div className="card price-hero">
          <div className="hero-grid">
            {[24, 22, 21, 18].map((k) => (
              <div className="hero-price" key={k}>
                <span className="label">جرام {k}</span>
                <span className="value">{formatMoney(gramPrice(k, "ksa"), "ksa")}</span>
              </div>
            ))}
          </div>
        </div>

        <h2>جدول أسعار الرياض كامل</h2>
        <GoldGramTable country="ksa" />
        <GoldSourceNote />

        <h2>السوق السعودي للذهب</h2>
        <p>
          الرياض فيها أسواق ذهب قديمة مثل سوق الديرة، ومحلات في المولات الكبيرة. السعر
          الأساسي واحد، والفرق في المصنعية وجودة الصياغة. الريال مربوط بالدولار عند 3.75،
          لذلك يتحرك سعر الذهب في الرياض مع السوق العالمي مباشرة.
        </p>
        <p>
          الضريبة عامل مهم في السعودية: 15% على المجوهرات تغيّر السعر النهائي كثيرًا. احسب
          الضريبة قبل أن تقارن سعر الرياض بسعر دبي أو أي سوق آخر.
        </p>

        <h2>نصيحة قبل الشراء</h2>
        <ul className="bullets">
          <li>اطلب الوزن بالجرام وسعر الجرام والمصنعية كتابةً.</li>
          <li>قارن ثلاث محلات في نفس اليوم.</li>
          <li>اسأل عن سياسة الاسترجاع والاستبدال.</li>
          <li>للادخار، السبائك أفضل من المجوهرات.</li>
        </ul>

        <h2>أسئلة شائعة</h2>
        {faqs.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}

        <div className="chip-row">
          <Link className="chip" href="/gold/dubai/">ذهب دبي</Link>
          <Link className="chip" href="/gold/used-gold/">الذهب المستعمل</Link>
          <Link className="chip" href="/gold/making-charges/">المصنعية</Link>
          <Link className="chip" href="/gold/">كل العيارات</Link>
        </div>

        <OfferLink offerKey="gold-saudi" country="ksa" label="اعرف سعر الذهب" />
      </div>
    </>
  );
}
